import { RefObject, useEffect, useState } from 'react';

export enum Sizeptions {
    ElementWidth = 'ElementWidth',
    ContentWidth = 'ContentWidth',
    ElementHeight = 'ElementHeight',
    ContentHeight = 'ContentHeight',
}
export const useResize = <T extends HTMLElement>(ref: RefObject<T>, options: Sizeptions) => {
    const [size, setSize] = useState<number | undefined>();
    const handleResize = () => {
        if (!ref.current) return;
        switch (options) {
            case Sizeptions.ElementWidth: {
                setSize(ref.current.offsetWidth);
                break;
            }
            case Sizeptions.ContentWidth: {
                setSize( ref.current.scrollWidth);
                break;
            }
            case Sizeptions.ElementHeight: {
                setSize( ref.current.offsetHeight);
                break;
            }
            case Sizeptions.ContentHeight: {
                setSize( ref.current.scrollHeight);
                break;
            }
            default : setSize(undefined);
        }
    };
    useEffect(() => {
        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    return size;
};
