import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

import DesktopNav from './DesktopNav';
import MenuButton from './MenuButton';
import MobileDrawer from './MobileDrawer';

/**
 * `actions` (e.g. the language switcher) is rendered right before the
 * menu button, so on mobile the order is: Language -> Menu.
 */
const Navigation = ({pathname, t, actions = null}) => {

    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const toggleRef = useRef(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    /** ------------------------------------
     * Close whenever the route changes
     * ------------------------------------ **/
    useEffect(() => {
        setOpen(false);
    }, [pathname]);


    const close = useCallback(() => {
        setOpen(false);
        toggleRef.current?.focus();
    }, []);

    const toggle = useCallback(() => setOpen((v) => !v), []);

    return (
        <>
            <DesktopNav pathname={pathname} t={t}/>

            <div className="ml-auto flex items-center gap-2 md:ml-0">
                {actions}

                <MenuButton
                    ref={toggleRef}
                    open={open}
                    onClick={toggle}
                    label={open ? t('Close menu') : t('Open menu')}
                />
            </div>


            {mounted &&
                createPortal(
                    <MobileDrawer
                        t={t}
                        open={open}
                        pathname={pathname}
                        onClose={close}
                    />,

                    document.getElementById('portal-root') ?? document.body,
                )}
        </>
    );
};

export default Navigation;