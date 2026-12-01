'use client'

import {
  Matrix,
  MatrixCell,
  MatrixColumnHeader,
  MatrixCorner,
  MatrixRegion,
  MatrixRow,
  MatrixRowHeader
} from '@cognitap/radiant'

const rows = ['A', 'B', 'C']
const seats = [1, 2, 3, 4, 5, 6]
const reserved = new Set(['A3', 'C4'])

export function PickSeats() {
  return (
    <div style={{ width: '100%', maxWidth: '28rem', minWidth: 0 }}>
      <Matrix
        aria-label="Cinema seats"
        columns={seats.length}
        type="multiple"
        defaultValue={['B2']}
      >
        <MatrixRow>
          <MatrixCorner />
          {seats.map(seat => (
            <MatrixColumnHeader key={seat}>{seat}</MatrixColumnHeader>
          ))}
        </MatrixRow>
        {rows.map(row => (
          <MatrixRow key={row}>
            <MatrixRowHeader>Row {row}</MatrixRowHeader>
            {seats.map(seat => {
              const id = `${row}${seat}`
              return (
                <MatrixCell
                  key={id}
                  value={id}
                  disabled={reserved.has(id)}
                >
                  {id}
                </MatrixCell>
              )
            })}
          </MatrixRow>
        ))}
        <MatrixRegion
          row={3}
          column={1}
          columnSpan={2}
          label="Extra legroom"
          series={3}
        />
      </Matrix>
    </div>
  )
}
