/** `useHelper` and `useAnimations` take a ref of any object type (#43). */
import '@sigx/runtime-dom';
import { test } from 'vitest';
import { BoxHelper, DirectionalLightHelper, type DirectionalLight, type Group, type Mesh } from 'three';
import { signal } from '@sigx/reactivity';
import { objectRef, useAnimations, useHelper } from '@sigx/three';

test('refs of concrete object types', () => {
    const light = objectRef<DirectionalLight>();
    const model = objectRef<Group>();
    const picked = signal<{ value: Mesh | null }>({ value: null });
    void (() => {
        useHelper(light, DirectionalLightHelper, 1, 'red');
        useHelper(() => light.current, DirectionalLightHelper, 1);
        useHelper(() => picked.value, BoxHelper);
        useAnimations([], model);
        useAnimations([], () => model.current);
        // @ts-expect-error a geometry is not an object of the scene
        useAnimations([], objectRef<import('three').BoxGeometry>());
    });
    void (<directionalLight ref={light} />);
});
