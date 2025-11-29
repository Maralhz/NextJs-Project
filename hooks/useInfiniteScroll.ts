import { useCallback, useEffect, useRef, useState } from "react";

interface UseInfiniteScrollOptions<T> {
    fetcher: (size: number) => Promise<T[]>;
    initialSize?: number;
    step?: number;
}

export function useInfiniteScroll<T>({
    fetcher,
    initialSize = 10,
    step = 10,
}: UseInfiniteScrollOptions<T>) {
    const observerRef = useRef<IntersectionObserver | null>(null);

    const [items, setItems] = useState<T[]>([]);
    const [size, setSize] = useState(initialSize);
    const [hasNext, setHasNext] = useState(true);
    const [isFetching, setIsFetching] = useState(false);

    // Load initial data
    useEffect(() => {
        const loadInitial = async () => {
            setIsFetching(true);
            try {
                const data = await fetcher(size);
                setItems(data);
                setHasNext(data.length === size);
            } finally {
                setIsFetching(false);
            }
        };

        loadInitial();
    }, [fetcher]);

    const loadMore = useCallback(async () => {
        if (!hasNext || isFetching) return;

        setIsFetching(true);
        const nextSize = size + step;

        try {
            const data = await fetcher(nextSize);
            const newItems = data.slice(size);
            if (newItems.length > 0) setItems((prev) => [...prev, ...newItems]);
            setSize(nextSize);
            setHasNext(data.length === nextSize); 
        } finally {
            setIsFetching(false);
        }
    }, [fetcher, hasNext, isFetching, size, step]);

    const lastElementRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (observerRef.current) observerRef.current.disconnect();
            if (node && hasNext && !isFetching) {
                observerRef.current = new IntersectionObserver(
                    (entries) => {
                        if (entries[0].isIntersecting) {
                            loadMore();
                        }
                    },
                    { rootMargin: "200px" }
                );
                observerRef.current.observe(node);
            }
        },
        [loadMore, hasNext, isFetching]
    );

    return { items, setItems, isFetching, hasNext, lastElementRef };
}
