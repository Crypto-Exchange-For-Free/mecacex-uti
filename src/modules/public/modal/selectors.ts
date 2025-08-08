import { RootState } from '../../index';
import { ModalState } from './reducer';

export const selectModalState = (state: RootState): ModalState => state.public.modal;
