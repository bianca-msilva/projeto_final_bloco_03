import Popup from 'reactjs-popup';

import 'reactjs-popup/dist/index.css';
import FormProduto from '../formproduto/FormProduto';

function ModalProduto() {
    return (
        <>
            <Popup
                trigger={
                    <button 
                        className='border rounded border-cyan-800 hover:border-white text-cyan-800 hover:text-white px-4 py-2 bg-white-700/50 hover:bg-cyan-700 cursor-pointer'>
                        Novo Produto
                    </button>
                }
                modal
                contentStyle={{
                    borderRadius: '1rem',
                    paddingBottom: '2rem',
                    backgroundColor: '#f1f5f9',
                    maxHeight: '90vh'
                }}
            >
                <FormProduto />
            </Popup>
        </>
    );
}

export default ModalProduto;