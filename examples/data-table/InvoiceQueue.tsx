'use client'

import { useState } from 'react'
import { DataTable, type DataTableColumn } from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

type Invoice = { id: string; client: string; amount: number; paid: boolean }

const invoices: readonly Invoice[] = [
  { id: '1012', client: 'Northwind', amount: 840, paid: true },
  { id: '1046', client: 'Cedar Studio', amount: 320, paid: false },
  { id: '1064', client: 'Juniper Works', amount: 560, paid: false }
]
const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
})
const columns: readonly DataTableColumn<Invoice>[] = [
  { id: 'client', header: 'Client', rowHeader: true, cell: row => row.client },
  {
    id: 'amount',
    header: 'Amount',
    width: 104,
    cell: row => money.format(row.amount),
    compare: (a, b) => a.amount - b.amount
  },
  { id: 'status', header: 'Status', width: 82, cell: row => (row.paid ? 'Paid' : 'Open') }
]
const getRowId = (row: Invoice) => row.id

export function InvoiceQueue() {
  const [selected, setSelected] = useState<readonly string[]>([])

  return (
    <div
      className="grid min-w-0 gap-2"
      style={{ width: '100%', maxWidth: '32rem' }}
    >
      <DataTable
        caption="Invoices"
        rows={invoices}
        columns={columns}
        getRowId={getRowId}
        parts={{ table: { style: { minWidth: '26rem', whiteSpace: 'nowrap' } } }}
        selection={{
          value: selected,
          onValueChange: setSelected,
          allLabel: 'Select all open invoices',
          labelForRow: row => 'Select invoice ' + row.id,
          isRowDisabled: row => row.paid
        }}
      />
      <output
        aria-label="Selected invoices"
        className="text-sm"
      >
        {selected.length} selected
      </output>
    </div>
  )
}
