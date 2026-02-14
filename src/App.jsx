import { useState, useEffect } from 'react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Backpack',
    price: 59.99,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Sunglasses',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'Camera',
    price: 449.99,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop',
  },
  {
    id: 7,
    name: 'Laptop Stand',
    price: 49.99,
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop',
  },
  {
    id: 8,
    name: 'Desk Lamp',
    price: 34.99,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop',
  },
];

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const lastActivity = localStorage.getItem('lastActivity');

    if (lastActivity && Date.now() - parseInt(lastActivity) > SEVEN_DAYS) {
      localStorage.removeItem('cart');
      localStorage.removeItem('lastActivity');
      return;
    }

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const updateActivity = () => {
    localStorage.setItem('lastActivity', Date.now().toString());
  };

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    updateActivity();
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    let newCart;

    if (existing) {
      newCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }

    saveCart(newCart);
    setNotification(`${product.name} added to cart!`);
    setShowCart(true);
    setTimeout(() => setNotification(''), 2000);
  };

  const updateQuantity = (id, delta) => {
    const newCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item,
      )
      .filter((item) => item.quantity > 0);

    saveCart(newCart);
  };

  const removeFromCart = (id) => {
    saveCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    saveCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900'>
      <header className='sticky top-0 z-40 backdrop-blur-md bg-slate-900/70 border-b border-slate-700'>
        <div className='max-w-7xl mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
            ShopCart
          </h1>
          <button
            onClick={() => {
              setShowCart(!showCart);
              updateActivity();
            }}
            className='relative p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors'
          >
            <svg
              className='w-6 h-6 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'
              />
            </svg>
            {totalItems > 0 && (
              <span className='absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold'>
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {notification && (
        <div className='fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse'>
          {notification}
        </div>
      )}

      <main className='max-w-7xl mx-auto px-4 py-8'>
        <h2 className='text-3xl font-bold text-white mb-8'>
          Featured Products
        </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className='group bg-slate-800/50 backdrop-blur rounded-2xl overflow-hidden border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20'
            >
              <div className='aspect-square overflow-hidden'>
                <img
                  src={product.image}
                  alt={product.name}
                  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                />
              </div>
              <div className='p-4'>
                <h3 className='text-lg font-semibold text-white mb-2'>
                  {product.name}
                </h3>
                <div className='flex items-center justify-between'>
                  <span className='text-2xl font-bold text-purple-400'>
                    ${product.price}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className='px-4 py-2 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-105'
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showCart && (
        <div className='fixed inset-0 z-50 flex justify-end'>
          <div
            className='absolute inset-0 bg-black/50 backdrop-blur-sm'
            onClick={() => setShowCart(false)}
          />
          <div className='relative w-full max-w-md bg-slate-900 border-l border-slate-700 h-full overflow-y-auto'>
            <div className='sticky top-0 bg-slate-900 border-b border-slate-700 p-4 flex justify-between items-center'>
              <h2 className='text-xl font-bold text-white'>
                Your Cart ({totalItems})
              </h2>
              <button
                onClick={() => setShowCart(false)}
                className='p-2 hover:bg-slate-800 rounded-full transition-colors'
              >
                <svg
                  className='w-5 h-5 text-white'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            {cart.length === 0 ? (
              <div className='flex flex-col items-center justify-center h-64 text-slate-400'>
                <svg
                  className='w-16 h-16 mb-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={1}
                    d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z'
                  />
                </svg>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className='p-4 space-y-4'>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className='flex gap-4 bg-slate-800/50 rounded-xl p-3'
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className='w-20 h-20 object-cover rounded-lg'
                      />
                      <div className='flex-1'>
                        <h3 className='text-white font-medium'>{item.name}</h3>
                        <p className='text-purple-400 font-bold'>
                          ${item.price}
                        </p>
                        <div className='flex items-center gap-2 mt-2'>
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className='w-7 h-7 flex items-center justify-center bg-slate-700 rounded-md hover:bg-slate-600 text-white'
                          >
                            -
                          </button>
                          <span className='text-white w-8 text-center'>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className='w-7 h-7 flex items-center justify-center bg-slate-700 rounded-md hover:bg-slate-600 text-white'
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className='ml-auto p-1 hover:bg-red-500/20 rounded text-red-400'
                          >
                            <svg
                              className='w-5 h-5'
                              fill='none'
                              stroke='currentColor'
                              viewBox='0 0 24 24'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className='sticky bottom-0 bg-slate-900 border-t border-slate-700 p-4 space-y-4'>
                  <div className='flex justify-between text-lg'>
                    <span className='text-slate-400'>Total</span>
                    <span className='text-white font-bold'>
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <button className='w-full py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all'>
                    Checkout
                  </button>
                  <button
                    onClick={clearCart}
                    className='w-full py-2 text-slate-400 hover:text-red-400 transition-colors text-sm'
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
