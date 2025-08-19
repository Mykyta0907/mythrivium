"use client";


import PropTypes from 'prop-types';
import Link from "next/link";
import {usePathname, useRouter} from 'next/navigation';
import {memo, useCallback} from "react";
import {motion} from 'framer-motion';
import {animationLeftToRight, animationLeftToRightBtn} from "@/lib/animationVariables";
import NextPageButton from '@/components/shared/NextPageButton/NextPageButton';
import './Header.scss';

function Header ({type = "default", className, classNameSvg, toggleModal}) {
    const location = usePathname();
    const router = useRouter();
    const pathname = usePathname();
    const MotionLink = motion(Link);
    const pages = ['/', '/services', '/nft', '/jobs', '/about', '/contacts'];
    const tableNavLinks = [
        {href: '/services', label: 'Services'},
        {href: '/nft', label: 'NFT'},
        {href: '/jobs', label: 'Jobs'},
        {href: '/about', label: 'About'},
        {href: '/contacts', label: 'Contact'}
    ];

    const isActive = useCallback((path) => location === path, [location]);
    const handleNext = useCallback(() => {
        const currentIndex = pages.indexOf(pathname);

        const nextIndex = (currentIndex + 1) % pages.length;
        router.push(pages[nextIndex]);
    }, [pathname, router]);
    const handlePrev = useCallback(() => {
        const currentIndex = pages.indexOf(pathname);

        if (currentIndex === -1) return;

        const prevIndex = (currentIndex - 1 + pages.length) % pages.length;

        router.push(pages[prevIndex]);
    }, [pathname, router]);
    const handleActive = useCallback((path) => ({
        color: isActive(path) ? '#FFD34E' : '#AA7F12',
    }), [isActive]);

    switch (type.toLowerCase()) {

    case "default":
        return (
            <header className = "header">
                <Link className = 'header-link' custom = {0} href = '/'>Mythrivium</Link>
                <nav className = 'nav-bar'>
                    {tableNavLinks.map((link, index) => (
                        <MotionLink style = {handleActive(link.href)} initial = "hidden"
                            variants = {animationLeftToRight} animate = "visible" key = {index} custom = {index}
                            className = "nav-link animated-component" href = {link.href}>
                            {link.label}
                        </MotionLink>
                    ))}
                </nav>
            </header>
        );

    case "rotable":
        return (
            <>
                <header className = "side-header">
                    <nav className = 'side-nav'>
                        {tableNavLinks.map((link, index) => (
                            <MotionLink style = {handleActive(link.href)} initial = "hidden"
                                variants = {animationLeftToRight} animate = "visible" key = {index} custom = {index}
                                className = "side-link animated-component" href = {link.href}>
                                {link.label}
                            </MotionLink>
                        ))}
                    </nav>
                </header>
                <NextPageButton className = {className} animationBtnNext = {animationLeftToRightBtn} type = 'rotated'
                    classNameSvg = {classNameSvg}/>
            </>
        )

    case "mobile":
        return (
            <header className = "header">
                <Link className = 'header-link' custom = {0} href = '/'>Mythrivium</Link>
                <div className = 'nav-bar-mobile'>
                    <div className = 'swip-container'>
                        <button onClick = {handlePrev} className = 'nav-bar-item animated-component'>
                            <svg className = "side-bar-svg" xmlns = "http://www.w3.org/2000/svg" viewBox = "0 0 24 24"
                                fill = "none">
                                <path
                                    d = "M13.4098 16.9999L9.16982 12.7099C9.07609 12.617 9.0017 12.5064 8.95093 12.3845C8.90016 12.2627 8.87402 12.132 8.87402 11.9999C8.87402 11.8679 8.90016 11.7372 8.95093 11.6154C9.0017 11.4935 9.07609 11.3829 9.16982 11.2899L13.4098 7.04995C13.5028 6.95622 13.6134 6.88183 13.7352 6.83106C13.8571 6.78029 13.9878 6.75415 14.1198 6.75415C14.2518 6.75415 14.3825 6.78029 14.5044 6.83106C14.6263 6.88183 14.7369 6.95622 14.8298 7.04995C15.0161 7.23731 15.1206 7.49076 15.1206 7.75495C15.1206 8.01913 15.0161 8.27259 14.8298 8.45995L11.2898 11.9999L14.8298 15.5399C15.0146 15.7262 15.1187 15.9776 15.1198 16.2399C15.1206 16.3716 15.0954 16.502 15.0456 16.6239C14.9958 16.7457 14.9225 16.8565 14.8298 16.9499C14.7402 17.047 14.6322 17.1254 14.5122 17.1805C14.3921 17.2356 14.2623 17.2664 14.1302 17.271C13.9982 17.2757 13.8666 17.2541 13.7429 17.2076C13.6193 17.161 13.506 17.0905 13.4098 16.9999Z"
                                    fill = "#828282"/>
                            </svg>
                            <p className = 'item-txt'>prev</p>
                        </button>
                        <button onClick = {handleNext} className = 'nav-bar-item animated-component'>
                            <p className = 'item-txt'>next</p>
                            <svg className = "side-bar-svg" xmlns = "http://www.w3.org/2000/svg" viewBox = "0 0 24 24"
                                fill = "none">
                                <path
                                    d = "M10.5902 7.00005L14.8302 11.2901C14.9239 11.383 14.9983 11.4936 15.0491 11.6155C15.0998 11.7373 15.126 11.868 15.126 12.0001C15.126 12.1321 15.0998 12.2628 15.0491 12.3846C14.9983 12.5065 14.9239 12.6171 14.8302 12.7101L10.5902 16.9501C10.4972 17.0438 10.3866 17.1182 10.2648 17.1689C10.1429 17.2197 10.0122 17.2458 9.88018 17.2458C9.74817 17.2458 9.61746 17.2197 9.4956 17.1689C9.37374 17.1182 9.26314 17.0438 9.17018 16.9501C8.98393 16.7627 8.87939 16.5092 8.87939 16.2451C8.87939 15.9809 8.98393 15.7274 9.17018 15.5401L12.7102 12.0001L9.17018 8.46005C8.98543 8.27379 8.88128 8.02239 8.88018 7.76005C8.87942 7.62844 8.90464 7.49798 8.95441 7.37614C9.00417 7.25431 9.0775 7.14349 9.17018 7.05005C9.2598 6.95298 9.36776 6.87462 9.48784 6.81952C9.60791 6.76441 9.73772 6.73364 9.86975 6.72899C10.0018 6.72434 10.1334 6.7459 10.2571 6.79243C10.3807 6.83895 10.494 6.90952 10.5902 7.00005Z"
                                    fill = "#828282"/>
                            </svg>
                        </button>
                    </div>
                    <button onClick = {toggleModal} className = 'side-bar-btn animated-component'>
                        <svg className = "side-bar-btn-svg" xmlns = "http://www.w3.org/2000/svg" viewBox = "0 0 24 24"
                            fill = "none">
                            <path
                                d = "M12 10C11.6044 10 11.2178 10.1173 10.8889 10.3371C10.56 10.5568 10.3036 10.8692 10.1522 11.2346C10.0009 11.6001 9.96126 12.0022 10.0384 12.3902C10.1156 12.7781 10.3061 13.1345 10.5858 13.4142C10.8655 13.6939 11.2219 13.8844 11.6098 13.9616C11.9978 14.0387 12.3999 13.9991 12.7654 13.8478C13.1308 13.6964 13.4432 13.44 13.6629 13.1111C13.8827 12.7822 14 12.3956 14 12C14 11.4696 13.7893 10.9609 13.4142 10.5858C13.0391 10.2107 12.5304 10 12 10ZM5 10C4.60444 10 4.21776 10.1173 3.88886 10.3371C3.55996 10.5568 3.30362 10.8692 3.15224 11.2346C3.00087 11.6001 2.96126 12.0022 3.03843 12.3902C3.1156 12.7781 3.30608 13.1345 3.58579 13.4142C3.86549 13.6939 4.22186 13.8844 4.60982 13.9616C4.99778 14.0387 5.39992 13.9991 5.76537 13.8478C6.13082 13.6964 6.44318 13.44 6.66294 13.1111C6.8827 12.7822 7 12.3956 7 12C7 11.4696 6.78929 10.9609 6.41421 10.5858C6.03914 10.2107 5.53043 10 5 10ZM19 10C18.6044 10 18.2178 10.1173 17.8889 10.3371C17.56 10.5568 17.3036 10.8692 17.1522 11.2346C17.0009 11.6001 16.9613 12.0022 17.0384 12.3902C17.1156 12.7781 17.3061 13.1345 17.5858 13.4142C17.8655 13.6939 18.2219 13.8844 18.6098 13.9616C18.9978 14.0387 19.3999 13.9991 19.7654 13.8478C20.1308 13.6964 20.4432 13.44 20.6629 13.1111C20.8827 12.7822 21 12.3956 21 12C21 11.4696 20.7893 10.9609 20.4142 10.5858C20.0391 10.2107 19.5304 10 19 10Z"
                                fill = "#828282"/>
                        </svg>
                    </button>
                </div>
            </header>
        )

    case "modal":
        return (
            <>
                <header className = "header-modal">
                    <Link className = 'modal-link' custom = {0} href = '/'>Mythrivium</Link>
                </header>
                <nav className = 'modal-nav-bar'>
                    {tableNavLinks.map((link, index) => (
                        <MotionLink style = {handleActive(link.href)} initial = "hidden"
                            variants = {animationLeftToRight} animate = "visible" key = {index} custom = {index}
                            className = "nav-link animated-component" href = {link.href}>
                            {link.label}
                        </MotionLink>
                    ))}
                </nav>
            </>
        )

    default:
        return null;
    }
}

Header.propTypes = {
    type: PropTypes.string,
    className: PropTypes.string,
    classNameSvg: PropTypes.string,
    toggleModal: PropTypes.func
}

export default memo(Header);