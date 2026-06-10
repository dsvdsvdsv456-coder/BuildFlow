"use client";

import Link from "next/link";
import { Eye, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/Table";
import type { Client } from "@/lib/types";
import { clientTypeLabels } from "@/lib/utils";

export function ClientTable({ clients, onDelete }: { clients: Client[]; onDelete: (id: number) => void }) {
  if (clients.length === 0) {
    return (
      <Card>
        <CardContent>
          <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">No clients found.</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Type</TableHeaderCell>
            <TableHeaderCell>Phone</TableHeaderCell>
            <TableHeaderCell>City</TableHeaderCell>
            <TableHeaderCell className="text-right">Actions</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => (
            <TableRow key={client.id}>
              <TableCell>
                <div className="font-semibold text-slate-950">{client.full_name}</div>
                <div className="text-xs text-slate-500">{client.email || "No email"}</div>
              </TableCell>
              <TableCell>
                <Badge>{clientTypeLabels[client.client_type]}</Badge>
              </TableCell>
              <TableCell>{client.phone || "Not set"}</TableCell>
              <TableCell>{client.city || "Not set"}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/clients/${client.id}`}
                    className="focus-ring inline-flex min-h-9 items-center justify-center rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Button type="button" variant="ghost" className="min-h-9 px-3" onClick={() => onDelete(client.id)}>
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
