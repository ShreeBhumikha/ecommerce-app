import React from 'react';
import { Toast as BsToast, ToastContainer } from 'react-bootstrap';

function Toast({ show, message, onClose }) {
    return (
        <ToastContainer position="bottom-end" className="p-3">
            <BsToast show={show} onClose={onClose} delay={3000} autohide bg="success">
                <BsToast.Header>
                    <strong className="me-auto">Success</strong>
                </BsToast.Header>
                <BsToast.Body className="text-white">{message}</BsToast.Body>
            </BsToast>
        </ToastContainer>
    );
}

export default Toast;