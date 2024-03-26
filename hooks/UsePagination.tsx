'use client'
import { useEffect, useState } from "react"

interface HookProps {
    propCount: number,
}

export function usePagination({ propCount }: HookProps) {
    const [count, setCount] = useState<number>(propCount)

    useEffect(() => {
        document.addEventListener('scroll', scrollHandler)
        return function () {
            document.removeEventListener('scroll', scrollHandler)
        }
    }, [])

    const scrollHandler = (e: any) => {
        const windowHeight =
            e.target.documentElement.scrollHeight -
            (e.target.documentElement.scrollTop + window.innerHeight) <
            100

        if (windowHeight) {
            setCount(prevState => prevState + 20)
        }
    }

    return count
}