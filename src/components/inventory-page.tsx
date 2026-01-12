"use client";

import React, { useState, useMemo } from 'react';
import { PlusCircle, Search, Edit, Trash2, Minus, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from "@/hooks/use-toast";
import { SumanLogo } from './SumanLogo';

type Part = {
  id: string;
  partNumber: string;
  description: string;
  quantity: number;
  price: number;
};

const initialParts: Part[] = [
  { id: '1', partNumber: 'TRK-001', description: 'Heavy-Duty Air Filter', quantity: 15, price: 45.99 },
  { id: '2', partNumber: 'TRK-002', description: 'Brake Pad Set', quantity: 30, price: 120.50 },
  { id: '3', partNumber: 'TRK-003', description: 'Engine Oil (5 Gallon)', quantity: 10, price: 75.00 },
  { id: '4', partNumber: 'TRK-004', description: '12-Volt Battery', quantity: 8, price: 150.75 },
  { id: '5', partNumber: 'TRK-005', description: 'Headlight Assembly', quantity: 22, price: 89.99 },
  { id: '6', partNumber: 'TRK-006', description: 'Radiator Hose Kit', quantity: 18, price: 35.25 },
  { id: '7', partNumber: 'TRK-007', description: 'Fuel Injector', quantity: 40, price: 95.00 },
  { id: '8', partNumber: 'TRK-008', description: 'Alternator', quantity: 12, price: 210.00 },
  { id: '9', partNumber: 'TRK-009', description: 'Tire - 295/75R22.5', quantity: 50, price: 450.00 },
  { id: '10', partNumber: 'TRK-010', description: 'Windshield Wiper Blade (22")', quantity: 100, price: 12.99 },
];

const partSchema = z.object({
  partNumber: z.string().min(1, 'Part number is required'),
  description: z.string().min(1, 'Description is required'),
  quantity: z.coerce.number().int().min(0, 'Quantity must be a non-negative number'),
  price: z.coerce.number().min(0.01, 'Price must be greater than 0'),
});

function PartForm({
    onSubmit,
    defaultValues,
    onClose,
  }: {
    onSubmit: (values: z.infer<typeof partSchema>) => void;
    defaultValues?: Partial<z.infer<typeof partSchema>>;
    onClose: () => void;
  }) {
    const form = useForm<z.infer<typeof partSchema>>({
      resolver: zodResolver(partSchema),
      defaultValues: defaultValues || {
        partNumber: '',
        description: '',
        quantity: 0,
        price: 0,
      },
    });
  
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <FormField
            control={form.control}
            name="partNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Part Number</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., TRK-011" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Serpentine Belt" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="$" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <DialogFooter className="pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {defaultValues ? 'Save Changes' : 'Add Part'}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    );
  }

export default function InventoryPage() {
  const [parts, setParts] = useState<Part[]>(initialParts);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<Part | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const filteredParts = useMemo(() => {
    if (!searchTerm) return parts;
    return parts.filter(
      (part) =>
        part.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [parts, searchTerm]);

  const totalInventoryValue = useMemo(() => {
    return parts.reduce((total, part) => total + part.quantity * part.price, 0);
  }, [parts]);

  const handleUpdateQuantity = (partId: string, change: number) => {
    setParts((currentParts) =>
      currentParts.map((part) => {
        if (part.id === partId) {
          const newQuantity = part.quantity + change;
          return { ...part, quantity: newQuantity >= 0 ? newQuantity : 0 };
        }
        return part;
      })
    );
  };
  
  function handleAddPart(values: z.infer<typeof partSchema>) {
    const newPart: Part = {
      id: crypto.randomUUID(),
      ...values,
    };
    setParts((currentParts) => [newPart, ...currentParts]);
    toast({
      title: "Part Added",
      description: `"${values.description}" has been added to the inventory.`,
    })
    setIsAddDialogOpen(false);
  }

  function handleEditPart(values: z.infer<typeof partSchema>) {
    if (!editingPart) return;
    setParts((currentParts) =>
      currentParts.map((part) =>
        part.id === editingPart.id ? { ...part, ...values } : part
      )
    );
    toast({
      title: 'Part Updated',
      description: `"${values.description}" has been updated.`,
    });
    setEditingPart(null);
    setIsEditDialogOpen(false);
  }

  function handleDeletePart(partId: string) {
    const partToDelete = parts.find(p => p.id === partId);
    if (partToDelete) {
        setParts((currentParts) => currentParts.filter((part) => part.id !== partId));
        toast({
          title: 'Part Deleted',
          description: `"${partToDelete.description}" has been removed from inventory.`,
          variant: 'destructive',
        });
    }
  }

  const openEditDialog = (part: Part) => {
    setEditingPart(part);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background w-full">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
            <div className='flex items-center justify-between mb-4'>
                <h1 className="text-2xl font-bold">Inventory</h1>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Part
                    </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add New Part</DialogTitle>
                        <DialogDescription>
                        Enter the details for the new part to add it to your inventory.
                        </DialogDescription>
                    </DialogHeader>
                    <PartForm onSubmit={handleAddPart} onClose={() => setIsAddDialogOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Total Inventory Value</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">
                    {totalInventoryValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </p>
                </CardContent>
            </Card>

            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Part</DialogTitle>
                    <DialogDescription>
                    Update the details for this part.
                    </DialogDescription>
                </DialogHeader>
                {editingPart && (
                    <PartForm onSubmit={handleEditPart} defaultValues={editingPart} onClose={() => setIsEditDialogOpen(false)} />
                )}
                </DialogContent>
            </Dialog>
        </header>

        <main>
          <Card>
            <CardHeader className="border-b">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle>Current Inventory</CardTitle>
                <div className="relative w-full sm:w-auto sm:max-w-xs">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search parts..."
                    className="w-full pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[150px]">Part Number</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-center w-[150px]">Quantity</TableHead>
                      <TableHead className="text-right w-[120px]">Price</TableHead>
                      <TableHead className="text-right w-[120px]">Total Value</TableHead>
                      <TableHead className="text-center w-[200px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredParts.length > 0 ? (
                      filteredParts.map((part) => (
                        <TableRow key={part.id}>
                          <TableCell className="font-medium">{part.partNumber}</TableCell>
                          <TableCell>{part.description}</TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                               <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleUpdateQuantity(part.id, -1)} aria-label={`Decrease quantity for ${part.description}`}>
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center">{part.quantity}</span>
                              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleUpdateQuantity(part.id, 1)} aria-label={`Increase quantity for ${part.description}`}>
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            {part.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                          </TableCell>
                          <TableCell className="text-right">
                            {(part.quantity * part.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                                <Button variant="ghost" size="icon" onClick={() => openEditDialog(part)} aria-label={`Edit ${part.description}`}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" aria-label={`Delete ${part.description}`}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the part
                                        and remove its data from our servers.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeletePart(part.id)}>Continue</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center">
                          No parts found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
