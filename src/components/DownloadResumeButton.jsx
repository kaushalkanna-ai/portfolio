import React from 'react';
import Button from './Button';
import { FileText } from 'lucide-react';
import { trackDownload } from './Analytics';

const DownloadResumeButton = ({ variant = 'primary', className = '' }) => {
    const getButtonProps = () => {
        switch (variant) {
            case 'nav':
                return {
                    variant: 'secondary',
                    size: 'sm',
                    className
                };
            case 'glass':
                return {
                    variant: 'secondary',
                    size: 'lg',
                    className
                };
            default:
                return {
                    variant: 'primary',
                    size: 'lg',
                    className
                };
        }
    };

    const handleClick = () => {
        trackDownload('Kaushal_Dontula_Resume.pdf');
    };

    return (
        <Button
            href="/Kaushal_Dontula_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            icon={FileText}
            aria-label="View Resume"
            onClick={handleClick}
            {...getButtonProps()}
        >
            {variant === 'nav' ? 'Resume' : 'View resume'}
        </Button>
    );
};

export default DownloadResumeButton;
