/**
 * GiftSystem component
 * - Presents a grid of gifts the user can send during a live stream.
 * - Closes immediately after a gift is sent.
 * - Spawns an independent overlay animation (e.g., Lion cinematic) that persists
 *   even after the modal closes by appending to document.body and cleaning up later.
 */

import React, { useMemo } from 'react'
import { X, Coins } from 'lucide-react'
import type { User } from '../../types'
import './GiftAnimations.css'

/**
 * Gift item definition
 */
interface GiftItem {
  /** Unique id */
  id: string
  /** Display name */
  name: string
  /** Price in coins */
  price: number
  /** Emoji/icon shown in the grid */
  emoji: string
  /** Animation key used by overlay renderer */
  animation: 'rose' | 'hat' | 'swing' | 'fight' | 'lion'
  /** Rarity for styling */
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  /** Optional description */
  description?: string
}

/**
 * Props for GiftSystem
 */
interface GiftSystemProps {
  /** Whether the modal is open */
  isOpen: boolean
  /** Close handler */
  onClose: () => void
  /** Current logged-in user (payer) */
  currentUser: User
  /** Recipient user (streamer) */
  recipientUser?: User
  /** Callback when a gift is sent */
  onGiftSent?: (gift: GiftItem) => void
  /** Callback to reflect wallet updates in parent state */
  onCoinsUpdated?: (newAmount: number) => void
}

/**
 * Available gifts shown in the grid
 */
const GIFTS: GiftItem[] = [
  {
    id: 'rose',
    name: 'Rose',
    price: 5,
    emoji: '🌹',
    animation: 'rose',
    rarity: 'common',
    description: 'A lovely rose'
  },
  {
    id: 'hat',
    name: 'Laughing Hat',
    price: 10,
    emoji: '🥳',
    animation: 'hat',
    rarity: 'common',
    description: 'Fun party hat'
  },
  {
    id: 'swing',
    name: 'Girl on Swing',
    price: 25,
    emoji: '👧',
    animation: 'swing',
    rarity: 'rare',
    description: 'Swing into joy'
  },
  {
    id: 'fight',
    name: 'Cat vs Bulldog',
    price: 40,
    emoji: '🐱🥊🐶',
    animation: 'fight',
    rarity: 'epic',
    description: 'Epic showdown'
  },
  {
    id: 'lion',
    name: 'Lion Roar',
    price: 120,
    emoji: '🦁',
    animation: 'lion',
    rarity: 'legendary',
    description: 'Cinematic lion walking with roar and cub'
  }
]

/**
 * Spawn an independent overlay element into document.body and remove it after duration.
 * Used to keep animations visible after the modal closes/unmounts.
 */
const spawnOverlay = (root: HTMLElement, durationMs: number) => {
  // Complex logic: create a container fixed over the app, add content, then auto-remove.
  const holder = document.createElement('div')
  holder.style.position = 'fixed'
  holder.style.inset = '0'
  holder.style.zIndex = '9999'
  holder.style.pointerEvents = 'none' // allow clicks through while animation plays
  holder.appendChild(root)
  document.body.appendChild(holder)

  window.setTimeout(() => {
    try {
      holder.remove()
    } catch {
      // ignore
    }
  }, durationMs)
}

/**
 * Show a simple floating emoji overlay as fallback/default animation.
 */
const showEmojiFloatOverlay = (emoji: string) => {
  const wrapper = document.createElement('div')
  wrapper.style.width = '100%'
  wrapper.style.height = '100%'
  wrapper.style.display = 'flex'
  wrapper.style.alignItems = 'flex-end'
  wrapper.style.justifyContent = 'center'
  wrapper.style.paddingBottom = '120px'

  const bubble = document.createElement('div')
  bubble.className = 'gift-sent-animation text-5xl'
  bubble.textContent = emoji
  wrapper.appendChild(bubble)

  spawnOverlay(wrapper, 3000)
}

/**
 * Show the cinematic Lion overlay.
 * Uses smart placeholder images to avoid external dependency management.
 */
const showLionOverlay = () => {
  // Root overlay container
  const root = document.createElement('div')
  root.className = 'gift-lion-overlay'

  // Scene box
  const scene = document.createElement('div')
  scene.className = 'gift-lion-scene relative'
  root.appendChild(scene)

  // Background image
  const bg = document.createElement('img')
  bg.className = 'gift-lion-bg object-cover'
  bg.src = 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/cc2cb92a-bd9c-4a85-a47b-f796fb64e315.jpg'
  scene.appendChild(bg)

  // Path container that slides across
  const path = document.createElement('div')
  path.className = 'gift-lion-path'
  scene.appendChild(path)

  // Lion container (bops)
  const lion = document.createElement('div')
  lion.className = 'gift-lion'
  path.appendChild(lion)

  // Lion body image
  const lionBody = document.createElement('img')
  lionBody.className = 'gift-lion-body'
  lionBody.src = 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/7e4c83ae-16ac-450d-9e8f-9f1c6bc80581.jpg'
  lion.appendChild(lionBody)

  // Cub image (carried)
  const cub = document.createElement('img')
  cub.className = 'gift-lion-cub'
  cub.src = 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/95927dfa-9352-40db-85bd-e2491dd3f829.jpg'
  lion.appendChild(cub)

  // Roar badge
  const roar = document.createElement('div')
  roar.className = 'gift-lion-roar text-xs md:text-sm'
  roar.textContent = 'ROAR!'
  lion.appendChild(roar)

  // Keep on screen long enough to complete animation
  spawnOverlay(root, 6000)
}

/**
 * Render a small animated preview inside the tile based on gift type.
 */
const GiftPreview: React.FC<{ gift: GiftItem }> = ({ gift }) => {
  if (gift.animation === 'swing') {
    return (
      <div className="gift-swing-container gift-animation-swing">
        <div className="swing-rope" />
        <div className="swing-seat">👧</div>
      </div>
    )
  }
  if (gift.animation === 'fight') {
    return (
      <div className="gift-fight-container gift-animation-fight">
        <span className="cat-fighter">🐱🥊</span>
        <span className="vs-text">VS</span>
        <span className="bulldog-fighter">🐶🥊</span>
      </div>
    )
  }
  if (gift.animation === 'hat') {
    return <span className="gift-animation-bounce text-3xl">🥳</span>
  }
  if (gift.animation === 'rose') {
    return <span className="gift-rose text-3xl">🌹</span>
  }
  if (gift.animation === 'lion') {
    return (
      <div className="gift-lion-mini">
        <span className="text-3xl">🦁</span>
      </div>
    )
  }
  return <span className="text-3xl">{gift.emoji}</span>
}

/**
 * Map rarity to tile border/shine styles
 */
const rarityStyles: Record<GiftItem['rarity'], string> = {
  common: 'border-gray-200',
  rare: 'border-blue-300',
  epic: 'border-purple-400 gift-sparkle',
  legendary: 'border-yellow-400 gift-sparkle'
}

/**
 * Main GiftSystem component
 */
const GiftSystem: React.FC<GiftSystemProps> = ({
  isOpen,
  onClose,
  currentUser,
  recipientUser,
  onGiftSent,
  onCoinsUpdated
}) => {
  // Compute wallet coins
  const coins = useMemo(() => Number(currentUser?.coins ?? 0), [currentUser])

  /**
   * Persist updated coins to localStorage for the session and notify parent.
   */
  const persistCoins = (newAmount: number) => {
    try {
      const updated = { ...currentUser, coins: newAmount }
      localStorage.setItem('bikBokUser', JSON.stringify(updated))
    } catch {
      // ignore storage issues
    }
    if (onCoinsUpdated) onCoinsUpdated(newAmount)
  }

  /**
   * Send the selected gift:
   * - Validate balance
   * - Deduct coins and persist
   * - Spawn overlay animation
   * - Call onGiftSent and close modal immediately
   */
  const handleSend = (gift: GiftItem) => {
    if (!currentUser) return
    const price = gift.price
    const balance = Number(currentUser.coins ?? 0)

    if (balance < price) {
      alert('Not enough coins to send this gift.')
      return
    }

    // Trigger animation overlay before closing
    if (gift.animation === 'lion') {
      showLionOverlay()
    } else {
      showEmojiFloatOverlay(gift.emoji)
    }

    // Deduct and persist
    const newAmount = Math.max(0, balance - price)
    persistCoins(newAmount)

    // Optionally call external coin updater if available in app utils
    try {
      // @ts-ignore Optional integration if exists
      import('../../utils/userAuth').then((mod: any) => {
        if (mod?.updateUserCoins) {
          try {
            mod.updateUserCoins(currentUser.id, -price)
          } catch {
            // ignore if signature differs
          }
        }
      }).catch(() => {})
    } catch {
      // ignore dynamic import errors
    }

    // Notify and close
    if (onGiftSent) onGiftSent(gift)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[95] flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full md:max-w-xl bg-white rounded-t-2xl md:rounded-2xl overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-yellow-50">
              <Coins className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">{currentUser.displayName}</div>
              <div className="text-gray-500">Coins: {coins}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close gifts"
            title="Close"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Recipient Note */}
        {recipientUser && (
          <div className="px-4 py-2 text-xs text-gray-600 border-b border-gray-100">
            Sending to <span className="font-medium">@{recipientUser.username}</span>
          </div>
        )}

        {/* Gift Grid */}
        <div className="p-4">
          <div className="grid grid-cols-4 gap-3">
            {GIFTS.map((gift) => (
              <button
                key={gift.id}
                onClick={() => handleSend(gift)}
                className={`group relative flex flex-col items-center justify-between p-3 rounded-xl border ${rarityStyles[gift.rarity]} hover:shadow-md hover:-translate-y-0.5 transition-all`}
                title={`Send ${gift.name} (${gift.price} coins)`}
              >
                <div className="h-12 flex items-center justify-center">
                  <GiftPreview gift={gift} />
                </div>
                <div className="mt-2 text-center">
                  <div className="text-xs font-medium text-gray-900">{gift.name}</div>
                  <div className="text-[10px] text-gray-500">{gift.price} coins</div>
                </div>

                {/* Shine for epic/legendary */}
                {(gift.rarity === 'epic' || gift.rarity === 'legendary') && (
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/40" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Footer hint */}
        <div className="px-4 pb-4">
          <p className="text-xs text-gray-500">
            Tip: Tap a gift to send instantly. Your gift animation will play over the live stream.
          </p>
        </div>
      </div>
    </div>
  )
}

export default GiftSystem
