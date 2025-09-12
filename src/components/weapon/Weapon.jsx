import * as THREE from 'three';
import { WeaponModel } from '@/components/weaponModel/WeaponModel';
import { useRef, useState, useEffect } from 'react';
import { Easing, Tween } from '@tweenjs/tween.js';
import { useFrame } from '@react-three/fiber';

export const Weapon = (props) => {
  const [isShooting, setIsShooting] = useState(false);
  const [recoilAnimation, setRecoilAnimation] = useState(null);
  const [recoilBackAnimation, setRecoilBackAnimation] = useState(null);
  const weaponRef = useRef();

  const recoilAmount = 0.03;
  const recoilDuration = 100;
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
    const recoilOffser = generateRecoilOffset();
    return currentPosition.clone().add(recoilOffser);
  };

  const initRecoilAnimation = () => {
    const currentPosition = new THREE.Vector3(0, 0, 0);
    const initialPosition = new THREE.Vector3(0, 0, 0);
    const newPosition = generateNewPositionOfRecoil(currentPosition);

    const twRecoilAnimation = new Tween(currentPosition)
      .to(newPosition, recoilDuration)
      .easing(easing)
      .onUpdate(() => {
        weaponRef.current.position.copy(currentPosition);
      });

    const twRecoilBackAnimation = new Tween(currentPosition)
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
    if (isShooting) {
      startShooting();
    }
  });

  return (
    <group {...props}>
      <WeaponModel />
      <group ref={weaponRef}>
        <WeaponModel />
      </group>
    </group>
  );
};
