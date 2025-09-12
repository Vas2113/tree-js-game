import * as THREE from 'three';
import { WeaponModel } from '../weaponModel/WeaponModel';
import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Easing, Group, Tween } from '@tweenjs/tween.js';

const tweenGroup = new Group();
const recoilAmount = 0.03;
const recoilDuration = 100;

export const Weapon = (props) => {
  const [recoilAnimation, setRecoilAnimation] = useState(null);
  const [recoilBackAnimation, setRecoilBackAnimation] = useState(null);
  const [isShooting, setIsShooting] = useState(false);
  const weaponRef = useRef();
  const easing = Easing.Quadratic.Out;

  useEffect(() => {
    document.addEventListener('mousedown', () => {
      setIsShooting(true);
    });

    document.addEventListener('mouseup', () => {
      setIsShooting(false);
    });
  }, []);

  const generateRecoilOffset = () => {
    return new THREE.Vector3(
      Math.random() * recoilAmount,
      Math.random() * recoilAmount,
      Math.random() * recoilAmount
    );
  };

  const generateNewPositionOfRecoil = (currentPosition) => {
    const recoilOffset = generateRecoilOffset();
    return currentPosition.clone().add(recoilOffset);
  };

  const initRecoilAnimation = () => {
    const currentPosition = new THREE.Vector3(0, 0, 0);
    const initialPosition = new THREE.Vector3(0, 0, 0);
    const newPosition = generateNewPositionOfRecoil(currentPosition);

    const twRecoilAnimation = new Tween(currentPosition, tweenGroup)
      .to(newPosition, recoilDuration)
      .easing(easing)
      .onUpdate(() => {
        weaponRef.current.position.copy(currentPosition);
      });

    const twRecoilBackAnimation = new Tween(currentPosition, tweenGroup)
      .to(initialPosition, recoilDuration)
      .easing(easing)
      .onUpdate(() => {
        weaponRef.current.position.copy(currentPosition);
      });

    twRecoilAnimation.chain(twRecoilBackAnimation);

    setRecoilAnimation(twRecoilAnimation);
    setRecoilBackAnimation(twRecoilBackAnimation);
  };

  const startShooting = () => {
    recoilAnimation.start();
  };

  useEffect(() => {
    initRecoilAnimation();

    if (isShooting) {
      startShooting();
    }
  }, [isShooting]);

  useFrame(() => {
    tweenGroup.update();

    if (isShooting) {
      startShooting();
    }
  });

  return (
    <group {...props}>
      <group ref={weaponRef}>
        <WeaponModel />
      </group>
    </group>
  );
};
