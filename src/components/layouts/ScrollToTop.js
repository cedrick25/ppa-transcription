import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const smoothScrollToTop = () => {
    document.getElementById('mainContainer').scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    console.log('smooth');
};

const ScrollToTop = () => {
    const { pathname } = useLocation();
    
    useEffect(() => {
        let container = document.getElementById('mainContainer') || window;

        container.scrollTo(0, 0);
    }, [pathname]);
    
    return null;
}

export { smoothScrollToTop };
export default ScrollToTop;