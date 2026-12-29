import React from 'react'
import { Oval } from 'react-loader-spinner'

export default function Loading() {
  return (
    <div>
      <Oval
  height={80}
  width={80}
  color="#0092b8"
  visible={true}
  ariaLabel="oval-loading"
  secondaryColor="#00d3f2"
  strokeWidth={2}
  strokeWidthSecondary={2}
/>
    </div>
  )
}
