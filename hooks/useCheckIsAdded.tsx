'use client'
import { Gradient } from "@/app/interfaces";
import { useEffect, useState } from 'react';
import { userAppSelector } from '@/redux/store';

interface HookProps {
    gradient: Gradient
}

export function useCheckIsAdded({ gradient }: HookProps) {
    const [isAdded, setIsAdded] = useState(false);
    const favoriteList = userAppSelector((state) => state.gradients.favoriteList);

    useEffect(() => {
        setIsAdded(favoriteList.some((item) => item.name === gradient.name));
    }, [gradient, favoriteList]);

    return isAdded;
}