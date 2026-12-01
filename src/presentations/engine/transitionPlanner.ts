import type {
  CharacterId,
  CharacterState,
  EnterDirection,
  ExitDirection,
  ObjectId,
  ObjectState,
  SlideConfig,
  TransitionStrategy,
} from '../types';

export interface ViewportBounds {
  width: number;
  height: number;
}

export interface ElementTransitionPlan<TId extends string, TState> {
  id: TId;
  role: 'shared' | 'entering' | 'exiting' | 'transforming-out';
  fromState: TState | null;
  toState: TState | null;
  enterFrom: EnterDirection;
  exitTo: ExitDirection;
}

export interface SlideTransitionPlan {
  strategy: TransitionStrategy;
  direction: 'forward' | 'backward';
  isSameEnvironment: boolean;
  transformSourceObjectId: ObjectId | null;
  productTransition: 'none' | 'enter' | 'exit' | 'morph' | 'transform-from-object';
  characters: ElementTransitionPlan<CharacterId, CharacterState>[];
  objects: ElementTransitionPlan<ObjectId, ObjectState>[];
}

function inferDirectionFromX(x: number): 'left' | 'right' {
  return x < 50 ? 'left' : 'right';
}

function reverseDirection(dir: EnterDirection): ExitDirection {
  switch (dir) {
    case 'left':
      return 'left';
    case 'right':
      return 'right';
    case 'top':
      return 'top';
    case 'bottom':
    default:
      return 'bottom';
  }
}

/**
 * Computes exact off-screen pixel offsets (x, y) relative to the stage viewport
 * and the element's target anchor + bounding dimensions so ZERO part of the
 * element is inside the visible presentation area before entering or after exiting.
 */
export function computeOffscreenOffset(
  direction: EnterDirection | ExitDirection,
  targetPctX: number,
  targetPctY: number,
  elementWidth: number,
  elementHeight: number,
  viewport: ViewportBounds,
  margin = 48
): { x: number; y: number } {
  const safeW = Math.max(viewport.width, 320);
  const safeH = Math.max(viewport.height, 320);
  const elW = Math.max(elementWidth, 140);
  const elH = Math.max(elementHeight, 140);

  const centerX = (targetPctX / 100) * safeW;
  const centerY = (targetPctY / 100) * safeH;

  switch (direction) {
    case 'left':
      // Move element left so its right edge (centerX + x + elW/2) <= -margin
      return { x: -(centerX + elW / 2 + margin), y: 0 };
    case 'right':
      // Move element right so its left edge (centerX + x - elW/2) >= safeW + margin
      return { x: safeW - centerX + elW / 2 + margin, y: 0 };
    case 'top':
      // Move element up so its bottom edge (centerY + y + elH/2) <= -margin
      return { x: 0, y: -(centerY + elH / 2 + margin) };
    case 'bottom':
    default:
      // Move element down so its top edge (centerY + y - elH/2) >= safeH + margin
      return { x: 0, y: safeH - centerY + elH / 2 + margin };
  }
}

/**
 * Next-slide-aware transition planner: inspects outgoingSlide -> incomingSlide
 * and classifies every character, object, background, and product demo into
 * shared, entering, exiting, or transforming roles for both forward and backward navigation.
 */
export function planSlideTransition(
  outgoingSlide: SlideConfig | null,
  incomingSlide: SlideConfig,
  castIds: CharacterId[],
  objectIds: ObjectId[],
  direction: 'forward' | 'backward'
): SlideTransitionPlan {
  const outChars = new Map(
    (outgoingSlide?.characters || []).filter((c) => c.visible).map((c) => [c.id, c])
  );
  const inChars = new Map(
    incomingSlide.characters.filter((c) => c.visible).map((c) => [c.id, c])
  );

  const outObjs = new Map(
    (outgoingSlide?.objects || []).filter((o) => o.visible).map((o) => [o.id, o])
  );
  const inObjs = new Map(
    incomingSlide.objects.filter((o) => o.visible).map((o) => [o.id, o])
  );

  const isSameEnvironment = Boolean(
    outgoingSlide &&
      outgoingSlide.sceneGroup === incomingSlide.sceneGroup &&
      outgoingSlide.background === incomingSlide.background
  );

  // Determine whether an outgoing object transforms into the incoming product demo
  const transformSourceId: ObjectId | null =
    direction === 'forward' &&
    incomingSlide.productDemo?.transformFromObjectId &&
    outObjs.has(incomingSlide.productDemo.transformFromObjectId)
      ? incomingSlide.productDemo.transformFromObjectId
      : null;

  let strategy: TransitionStrategy = 'initial-entrance';
  if (outgoingSlide) {
    if (transformSourceId || (isSameEnvironment && incomingSlide.productDemo && !outgoingSlide.productDemo)) {
      strategy = 'preserve-and-transform';
    } else if (isSameEnvironment) {
      strategy = 'preserve-and-evolve';
    } else {
      strategy = 'coordinated-scene-change';
    }
  }

  const characters: ElementTransitionPlan<CharacterId, CharacterState>[] = [];
  castIds.forEach((id) => {
    const fromState = outChars.get(id) ?? null;
    const toState = inChars.get(id) ?? null;
    if (!fromState && !toState) return;

    // If reversing backward, enter from the side it previously exited to (or its natural side)
    const defaultEnter: EnterDirection = toState
      ? direction === 'backward' && toState.exitTo
        ? toState.exitTo
        : toState.enterFrom ?? inferDirectionFromX(toState.x)
      : 'left';

    const defaultExit: ExitDirection = fromState
      ? direction === 'backward' && fromState.enterFrom
        ? reverseDirection(fromState.enterFrom)
        : fromState.exitTo ?? inferDirectionFromX(fromState.x)
      : 'left';

    if (fromState && toState) {
      characters.push({
        id,
        role: 'shared',
        fromState,
        toState,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    } else if (toState) {
      characters.push({
        id,
        role: 'entering',
        fromState: null,
        toState,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    } else if (fromState) {
      characters.push({
        id,
        role: 'exiting',
        fromState,
        toState: null,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    }
  });

  const objects: ElementTransitionPlan<ObjectId, ObjectState>[] = [];
  objectIds.forEach((id) => {
    const fromState = outObjs.get(id) ?? null;
    const toState = inObjs.get(id) ?? null;
    if (!fromState && !toState) return;

    const defaultEnter: EnterDirection = toState
      ? direction === 'backward' && toState.exitTo
        ? toState.exitTo
        : toState.enterFrom ?? inferDirectionFromX(toState.x)
      : 'bottom';

    const defaultExit: ExitDirection = fromState
      ? direction === 'backward' && fromState.enterFrom
        ? reverseDirection(fromState.enterFrom)
        : fromState.exitTo ?? 'bottom'
      : 'bottom';

    if (fromState && toState) {
      objects.push({
        id,
        role: 'shared',
        fromState,
        toState,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    } else if (toState) {
      objects.push({
        id,
        role: 'entering',
        fromState: null,
        toState,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    } else if (fromState) {
      objects.push({
        id,
        role: transformSourceId === id ? 'transforming-out' : 'exiting',
        fromState,
        toState: null,
        enterFrom: defaultEnter,
        exitTo: defaultExit,
      });
    }
  });

  let productTransition: SlideTransitionPlan['productTransition'] = 'none';
  if (outgoingSlide?.productDemo && incomingSlide.productDemo) {
    productTransition = 'morph';
  } else if (incomingSlide.productDemo && transformSourceId) {
    productTransition = 'transform-from-object';
  } else if (incomingSlide.productDemo) {
    productTransition = 'enter';
  } else if (outgoingSlide?.productDemo) {
    productTransition = 'exit';
  }

  return {
    strategy,
    direction,
    isSameEnvironment,
    transformSourceObjectId: transformSourceId,
    productTransition,
    characters,
    objects,
  };
}
