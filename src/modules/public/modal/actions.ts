import { MODAL_DATA, MODAL_DELETE, MODAL_PUSH } from './constants';
import { ModalState } from './reducer';

export interface ModalPush {
    type: typeof MODAL_PUSH;
    payload: Partial<ModalState>;
}

export interface ModalData {
    type: typeof MODAL_DATA;
    payload: Partial<ModalState>;
}

export interface ModalDelete {
    type: typeof MODAL_DELETE;
}

export type ModalAction = ModalPush | ModalData | ModalDelete;

export const modalPush = (payload: ModalPush['payload']): ModalPush => ({
    type: MODAL_PUSH,
    payload,
});

export const modalData = (payload: ModalData['payload']): ModalData => ({
    type: MODAL_DATA,
    payload,
});

export const modalDelete = (): ModalDelete => ({
    type: MODAL_DELETE,
});
