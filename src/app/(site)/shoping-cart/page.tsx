'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Minus,
  Plus,
  ArrowLeft,
  Loader2,
  Trash2
} from 'lucide-react'

import {
  getCartAPI,
  updateCartAPI,
  removeFromCartAPI,
  clearCartAPI
} from '@/app/api/cart.api'

import { isLoggedIn } from '@/utils/auth'

interface Size {
  _id: string
  size: string
  price: number
  finalPrice?: number
  stock: number
  isSelected: boolean
}

interface CartItem {
  _id: string
  quantity: number
  subtotal: number
  selectedSizeId: string

  product: {
    _id: string
    name: string
  }

  variant: {
    _id: string
    color: string
    images: string[]
    sizes: Size[]
  }
}

export default function CartPage() {
  const router = useRouter()

  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [clearing, setClearing] = useState(false)

  // ================= HELPERS =================
  const getSelectedSize = (item: CartItem) =>
    item.variant.sizes.find(s => s.isSelected)

  const formatPrice = (n: number) =>
    `₹${n.toLocaleString('en-IN')}`

  // ================= FETCH CART =================
  const fetchCart = async () => {
    try {
      setLoading(true)

      if (!isLoggedIn()) {
        router.push('/auth/login')
        return
      }

      const res = await getCartAPI()
      setCartItems(res?.data?.cart || [])
    } catch (err) {
      console.error('FETCH CART ERROR ❌', err)
      setCartItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [])

  // ================= QUANTITY =================
  const updateQty = async (id: string, qty: number) => {
    if (qty < 1) return

    try {
      setUpdatingId(id)
      await updateCartAPI(id, { quantity: qty })
      fetchCart()
    } finally {
      setUpdatingId(null)
    }
  }

  const removeItem = async (id: string) => {
    try {
      setUpdatingId(id)
      await removeFromCartAPI(id)
      fetchCart()
    } finally {
      setUpdatingId(null)
    }
  }

  const clearCart = async () => {
    if (!confirm('Clear entire cart?')) return
    try {
      setClearing(true)
      await clearCartAPI()
      setCartItems([])
    } finally {
      setClearing(false)
    }
  }

  // ================= TOTALS =================
  const subtotal = cartItems.reduce((sum, item) => {
    const size = getSelectedSize(item)
    const price = size?.finalPrice ?? size?.price ?? 0
    return sum + price * item.quantity
  }, 0)

  const shipping = 5
  const tax = 56.32
  const total = subtotal + shipping + tax

  // ================= UI =================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-8 h-8 text-[#8B1A1A]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 py-10">

        <button
          onClick={() => router.push('/saree')}
          className="flex items-center gap-2 mb-6 text-gray-600"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="flex justify-between items-center mb-8">
          <h1 className="tracking-[0.3em] text-2xl">
            SHOPPING CART
          </h1>

          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              disabled={clearing}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded"
            >
              {clearing ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                <Trash2 size={16} />
              )}
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500">
            Your cart is empty
          </p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-5">
              {cartItems.map(item => {
                const selectedSize = getSelectedSize(item)
                const unitPrice =
                  selectedSize?.finalPrice ?? selectedSize?.price ?? 0

                return (
                  <div
                    key={item._id}
                    className="bg-white p-4 rounded flex gap-4"
                  >
                    <img
                      src={item.variant.images[0]}
                      className="w-24 h-32 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3 className="font-medium">
                        {item.product.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Color: {item.variant.color}
                      </p>

                      <p className="text-sm">
                        Size: {selectedSize?.size}
                      </p>

                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex border py-2 rounded">
                          <button
                            onClick={() =>
                              updateQty(item._id, item.quantity - 1)
                            }
                            className="px-3"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="px-4">
                            {updatingId === item._id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              item.quantity
                            )}
                          </span>

                          <button
                            onClick={() =>
                              updateQty(item._id, item.quantity + 1)
                            }
                            className="px-3"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <span className="text-sm">
                          {formatPrice(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-medium">
                        {formatPrice(unitPrice)}
                      </p>
                      <button
                        onClick={() => removeItem(item._id)}
                        className="text-red-600 text-sm mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="bg-white p-6 rounded h-fit">
              <h2 className="font-medium mb-4">
                PRICE DETAILS
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{formatPrice(shipping)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>

                <div className="border-t pt-3 flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full mt-6 bg-[#8B1A1A] text-white py-3 rounded"
              >
                Check-out
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
