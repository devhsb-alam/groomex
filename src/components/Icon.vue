<script setup>
import {
  Scissors, PawPrint, Dumbbell, Wallet, Shirt, Stethoscope, PackageCheck, ShieldCheck, Factory, Globe2,
  Palette, Tag, Box, Ruler, ClipboardCheck, Truck, Layers, Check, Mail, MapPin, Phone, MessageCircle,
  Copy, Search, Menu, X, ChevronDown, ArrowRight, ArrowLeft, ArrowUpRight, Sparkles,
  Brush, Rows3, Zap, Droplets, Armchair, Gift, Download
} from 'lucide-vue-next'

const map = {
  scissors: Scissors, paw: PawPrint, dumbbell: Dumbbell, wallet: Wallet, shirt: Shirt, stethoscope: Stethoscope,
  package: PackageCheck, shield: ShieldCheck, factory: Factory, globe: Globe2, palette: Palette, tag: Tag, box: Box,
  ruler: Ruler, clipboard: ClipboardCheck, truck: Truck, layers: Layers, check: Check, mail: Mail, pin: MapPin,
  phone: Phone, chat: MessageCircle, copy: Copy, search: Search, menu: Menu, x: X, chevron: ChevronDown,
  arrow: ArrowRight, back: ArrowLeft, up: ArrowUpRight, sparkles: Sparkles,
  brush: Brush, comb: Rows3, zap: Zap, droplets: Droplets, armchair: Armchair, gift: Gift, download: Download
}
const props = defineProps({ name: String, size: { type: Number, default: 22 }, stroke: { type: Number, default: 1.75 } })
</script>
<template><component :is="map[props.name] || Sparkles" :size="size" :stroke-width="stroke" aria-hidden="true" focusable="false" /></template>
