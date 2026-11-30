'use client'

import { Rating } from '@cognitap/radiant'

export function RateDelivery() {
  return (
    <Rating
      label="Rate this delivery"
      defaultValue={3}
    />
  )
}
