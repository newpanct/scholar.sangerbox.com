import React, { useState, useEffect } from'react';
import { Tooltip } from 'antd';
import { ArrowUpOutlined } from '@ant-design/icons';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 80) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        isVisible && (
            <Tooltip title="回到顶部/Back To Top">
                <div 
                    className="back-to-top-button"
                    onClick={scrollToTop}
                    style={{
                        position: 'fixed',
                        right: '24px',
                        bottom: '48px',
                        width: '48px',
                        height: '48px',
                        borderRadius: '8px',
                        backgroundColor: 'rgb(66,133,244)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'opacity 0.3s',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        opacity: isVisible ? 1 : 0
                    }}
                >
                    <ArrowUpOutlined style={{ fontSize: '20px' }} />
                </div>
            </Tooltip>
        )
    );
};

export default BackToTop;
