import React, { useEffect, useState, useCallback } from 'react';
import { IPopup } from 'modules/plugins/popup';
import { LightBoxPopup } from './LightBoxPopup';
import { addHiddenPopup, isPopupHidden } from 'helpers/popupStorage';

interface PopupProps {
    popup: IPopup;
}

const popupComponentMap: Record<
    string,
    React.FC<{ popup: IPopup; onClose: (doNotShowAgain?: boolean) => void }>
> = {
    lightbox: LightBoxPopup,
};

export const PopupContainer: React.FC<PopupProps> = ({ popup }) => {
    const [visible, setVisible] = useState(false);
    const [hasClosed, setHasClosed] = useState(false);

    // Updated destructuring to match the IPopup interface
    const {
        showOnLoad,
        showAfterDelay,
        closeAfter,
        closeOnOverlayClick,
        closeOnEsc,
        type,
        popupId,
    } = popup;

    const openPopup = useCallback(() => {
        if (!isPopupHidden(popupId) && !hasClosed) {
            setVisible(true);
        }
    }, [popupId, hasClosed]);

    const closePopup = useCallback(
        (doNotShow?: boolean) => {
            setVisible(false);
            setHasClosed(true);

            if (doNotShow) {
                addHiddenPopup(popupId);
                console.log(`Popup ${popupId} added to hidden list`);
            }
        },
        [popupId],
    );

    useEffect(() => {
        let showTimeout: NodeJS.Timeout | null = null;
        let closeTimeout: NodeJS.Timeout | null = null;

        if (isPopupHidden(popupId)) return;

        if (showOnLoad) {
            openPopup();

            if (closeAfter > 0) {
                closeTimeout = setTimeout(() => {
                    closePopup();
                }, closeAfter * 1000);
            }
        } else if (showAfterDelay > 0) {
            showTimeout = setTimeout(() => {
                openPopup();

                if (closeAfter > 0) {
                    closeTimeout = setTimeout(() => {
                        closePopup();
                    }, closeAfter * 1000);
                }
            }, showAfterDelay * 1000);
        }

        return () => {
            if (showTimeout) clearTimeout(showTimeout);
            if (closeTimeout) clearTimeout(closeTimeout);
        };
    }, [popupId, showOnLoad, showAfterDelay, closeAfter, openPopup, closePopup]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && closeOnEsc) {
                closePopup();
            }
        };

        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [closeOnEsc, closePopup]);

    if (!visible) return null;

    const SpecificPopup = popupComponentMap[type];
    if (!SpecificPopup) {
        console.warn(`Unsupported popup type: ${type}`);
        return null;
    }

    return <SpecificPopup popup={popup} onClose={closePopup} />;
};
