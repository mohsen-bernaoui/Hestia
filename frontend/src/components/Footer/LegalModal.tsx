import React, { useEffect, useRef } from 'react';

const LegalModal = ({ closeModal, title, content }: { closeModal: () => void, title: string, content: string }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Function to handle clicks outside the modal
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                closeModal(); // Close the modal if click is outside the modal content
            }
        };

        const handleEscape = (event: KeyboardEvent) => event.key === 'Escape' && closeModal();

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        // Remove event listener when component unmounts
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [closeModal]);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-1">
            <div ref={modalRef} role="dialog" aria-modal="true" aria-label={title} className="bg-white p-8 rounded-lg w-96 relative">
                <button type="button" onClick={closeModal} aria-label="Close" className="absolute top-2 right-3 text-2xl leading-none text-gray-500 hover:text-gray-800">
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">{title}</h2>
                <p>{content}</p>
            </div>
        </div>
    );
};

export default LegalModal;
