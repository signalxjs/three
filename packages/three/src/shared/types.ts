import type { Object3D } from 'three';

/** Read-only view of a signal-like value (`PrimitiveSignal`, `Computed`, a `toSignal` view). */
export interface ReadSignal<T> {
    readonly value: T;
}

/** What composables accept "as anything reactive-ish": a value, a `{ value }` handle, or a getter. */
export type MaybeSignal<T> = T | ReadSignal<T> | (() => T);

/**
 * An object of the scene: an `objectRef()` of any object type, the object
 * itself, or a signal/getter of it. Not `ObjectRef<Object3D>`: a ref is also a
 * function that TAKES a node, so `ObjectRef<Mesh>` is not assignable to it (#43).
 */
export type ObjectSource = (((node: any) => void) & { readonly current: Object3D | null }) | MaybeSignal<Object3D | null | undefined>;

/** Detaches whatever the composable attached. */
export type Stop = () => void;
