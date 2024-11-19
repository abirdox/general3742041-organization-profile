'use client'
import { ToastContainer } from 'react-toastify';
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeDocumentHeight, changeDocumentWidth, changeTheme } from '@/feature/app/redux/slice';
import { RootState } from '@/utils/store';
import { CustomProvider } from 'rsuite';

export function DefaultWrapper({ children }: { children: React.ReactNode }) {

    const dispatch = useDispatch();
    const { theme, colorScheme } = useSelector((state: RootState) => state.app)
    const darkThemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    darkThemeMq.addListener(e => {
        if (e.matches) {
            dispatch(changeTheme('dark'))
        } else {
            dispatch(changeTheme('light'))
        }
    });

    useEffect(() => {
        dispatch(changeDocumentWidth(document.body.clientWidth))
    }, [document.body.clientWidth])

    useEffect(() => {
        dispatch(changeDocumentHeight(document.body.clientHeight))
    }, [document.body.clientHeight])



    window.addEventListener("resize", function(event) {
        dispatch(changeDocumentWidth(document.body.clientWidth))
        dispatch(changeDocumentHeight(document.body.clientHeight))

        console.log(document.body.clientWidth + ' wide by ' + document.body.clientHeight+' high');
    })

    console.log("colorScheme: ", colorScheme, theme)

    return (
        <>
            <CustomProvider theme={theme == 'dark' ? 'dark' : 'light'}>
                <div className={theme}>
                    <div className={theme+'-'+colorScheme}>
                        <PrimeReactProvider>
                            {children}
                            <ToastContainer
                                position="top-center"
                                autoClose={5000}
                                hideProgressBar={false}
                                newestOnTop={false}
                                closeOnClick
                                rtl={false}
                                pauseOnFocusLoss
                                draggable
                                pauseOnHover
                                theme="dark" />
                        </PrimeReactProvider>
                    </div>
                </div>

            </CustomProvider>
        </>
    )
}