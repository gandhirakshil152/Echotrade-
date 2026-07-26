import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  symbol: string;
  price: number;
  tradeType: 'BUY' | 'SELL';
  maxQuantity?: number;
  balance?: number;
  initialQuantity?: number;
  initialLimitPrice?: number;
  onConfirm: (quantity: number, limitPrice?: number) => void;
}

export const TradeDialog: React.FC<TradeDialogProps> = ({
  open,
  onOpenChange,
  symbol,
  price,
  tradeType,
  maxQuantity,
  balance,
  initialQuantity,
  initialLimitPrice,
  onConfirm
}) => {
  const [quantity, setQuantity] = useState(initialQuantity || 1);
  const [orderType, setOrderType] = useState<'market' | 'limit'>(initialLimitPrice ? 'limit' : 'market');
  const [limitPrice, setLimitPrice] = useState(initialLimitPrice || price);

  // Update quantity when initialQuantity changes (from voice command)
  useEffect(() => {
    if (initialQuantity && initialQuantity > 0) {
      setQuantity(initialQuantity);
    }
  }, [initialQuantity]);

  // Update limit price when market price changes
  useEffect(() => {
    setLimitPrice(price);
  }, [price]);

  // Reset when dialog opens
  useEffect(() => {
    if (open) {
      setQuantity(initialQuantity || 1);
      setOrderType(initialLimitPrice ? 'limit' : 'market');
      setLimitPrice(initialLimitPrice || price);
    }
  }, [open, initialQuantity, initialLimitPrice, price]);

  const effectivePrice = orderType === 'limit' ? limitPrice : price;
  const totalAmount = quantity * effectivePrice;
  const canAfford = tradeType === 'BUY' ? (balance || 0) >= totalAmount : true;
  const hasShares = tradeType === 'SELL' ? (maxQuantity || 0) >= quantity : true;

  const handleConfirm = () => {
    if (quantity > 0 && canAfford && hasShares) {
      onConfirm(quantity, orderType === 'limit' ? limitPrice : undefined);
      onOpenChange(false);
      setQuantity(1);
      setOrderType('market');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border">
        <DialogHeader>
          <DialogTitle className="font-mono">
            {tradeType} {symbol}
          </DialogTitle>
          <DialogDescription>
            Market price: <span className="font-mono font-bold text-primary">₹{price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Order Type Tabs */}
          <Tabs value={orderType} onValueChange={(v) => setOrderType(v as 'market' | 'limit')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="market">Market Order</TabsTrigger>
              <TabsTrigger value="limit">Limit Order</TabsTrigger>
            </TabsList>
            <TabsContent value="market" className="mt-4">
              <p className="text-sm text-muted-foreground">
                Execute immediately at current market price
              </p>
            </TabsContent>
            <TabsContent value="limit" className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="limitPrice">Limit Price (₹)</Label>
                <Input
                  id="limitPrice"
                  type="number"
                  step="0.01"
                  min={0.01}
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(Math.max(0.01, parseFloat(e.target.value) || price))}
                  className="font-mono"
                />
                <p className="text-xs text-muted-foreground">
                  {tradeType === 'BUY' 
                    ? 'Order executes when price drops to or below this level'
                    : 'Order executes when price rises to or above this level'}
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              max={tradeType === 'SELL' ? maxQuantity : undefined}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="font-mono"
            />
          </div>

          <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order Type</span>
              <span className="font-mono capitalize">{orderType}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Price per share</span>
              <span className="font-mono">₹{effectivePrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Quantity</span>
              <span className="font-mono">{quantity}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-medium">Total</span>
              <span className="font-mono font-bold text-primary">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          {tradeType === 'BUY' && (
            <p className="text-sm text-muted-foreground">
              Available balance: <span className="font-mono text-foreground">₹{balance?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </p>
          )}
          {tradeType === 'SELL' && (
            <p className="text-sm text-muted-foreground">
              Shares owned: <span className="font-mono text-foreground">{maxQuantity}</span>
            </p>
          )}

          {!canAfford && (
            <p className="text-sm text-loss">Insufficient balance</p>
          )}
          {!hasShares && (
            <p className="text-sm text-loss">Insufficient shares</p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant={tradeType === 'BUY' ? 'success' : 'destructive'}
            onClick={handleConfirm}
            disabled={!canAfford || !hasShares || quantity < 1}
          >
            {orderType === 'limit' ? 'Place Limit Order' : `Confirm ${tradeType}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
