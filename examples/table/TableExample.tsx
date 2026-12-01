'use client'

import { useId, useState } from 'react'
import {
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableContainer,
  TableFoot,
  TableHead,
  TableHeader,
  TableRow
} from '@cognitap/radiant'
import '@cognitap/radiant/styles.css'

const members = [
  { name: 'Jordan Rivera', role: 'Designer', email: 'jordan@example.com' },
  { name: 'Sam Lee', role: 'Engineer', email: 'sam@example.com' }
]

export function TableExample() {
  const caption = useId()
  const [wide, setWide] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <div
      className="grid min-w-0 gap-3"
      style={{ width: '100%', maxWidth: '32rem' }}
    >
      <Checkbox
        label="Use wide columns"
        checked={wide}
        onChange={event => setWide(event.target.checked)}
      />
      <TableContainer aria-labelledby={caption}>
        <Table style={{ minWidth: wide ? '42rem' : undefined }}>
          <TableCaption id={caption}>Team members</TableCaption>
          <TableHead>
            <TableRow>
              <TableHeader>Name</TableHeader>
              <TableHeader>Role</TableHeader>
              <TableHeader>Contact</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {members.map(member => (
              <TableRow key={member.name}>
                <TableHeader scope="row">{member.name}</TableHeader>
                <TableCell className="whitespace-nowrap">{member.role}</TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    controlSize="small"
                    className="whitespace-nowrap"
                    aria-label={`Show email for ${member.name}`}
                    onClick={() => setEmail(member.email)}
                  >
                    Show email
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFoot>
            <TableRow>
              <TableCell colSpan={3}>{members.length} members</TableCell>
            </TableRow>
          </TableFoot>
        </Table>
      </TableContainer>
      <output aria-label="Member email">{email}</output>
    </div>
  )
}
