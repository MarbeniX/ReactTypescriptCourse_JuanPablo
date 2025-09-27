import { MenuItem, OrderItem } from '../types/index'
import { formatCurrency } from '../helpers/index'


type OrderContentsProps = {
    order: OrderItem[]
    removeItem: (id: MenuItem['id']) => void
}

export default function OrderContents({order, removeItem} : OrderContentsProps) {
    return (
        <div>
            <h2 className='font-black text-4xl'>Cosumo</h2>
            <div className='space-y-3 mt-5'>
                {order.map(item => (
                        <div 
                            key={item.id}
                            className='flex justify-between items-center border-t border-gray-200 py-5 last-of-type:border-b'
                        >
                            <div>
                                <p className='text-lg'>
                                    {item.name} - {formatCurrency(item.price)}
                                </p>
                                <p className='font-black'>
                                    Cantidad: {item.quantity} - {formatCurrency(item.price * item.quantity)}
                                </p>
                            </div>

                            <button 
                                className='bg-red-500 text-white px-2 py-1 rounded'
                                onClick={() => removeItem(item.id)}
                            >
                                X
                            </button>
                        </div>
                ))}
            </div>
        </div>
    )
}
