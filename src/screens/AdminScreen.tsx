import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
  Alert,
} from 'react-native';

import Navbar from '../components/Navbar';
import type { NavKey } from '../types/navigation';

type Props = {
  active: NavKey;
  cartCount: number;
  onNavigate: (key: NavKey) => void;
};

type ProductStatus = 'active' | 'inactive';

type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: 'running' | 'basketball' | 'training' | 'lifestyle';
  stock: number;
  status: ProductStatus;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Air Classic White',
    brand: 'Premium',
    price: 129,
    category: 'lifestyle',
    stock: 45,
    status: 'active',
  },
  {
    id: 2,
    name: 'Shadow Runner Pro',
    brand: 'SportLine',
    price: 159,
    category: 'running',
    stock: 32,
    status: 'active',
  },
  {
    id: 3,
    name: 'Velocity Red',
    brand: 'AthleteX',
    price: 145,
    category: 'training',
    stock: 28,
    status: 'active',
  },
  {
    id: 4,
    name: 'Court Legend Blue',
    brand: 'Hoops',
    price: 175,
    category: 'basketball',
    stock: 15,
    status: 'active',
  },
  {
    id: 5,
    name: 'Solar Yellow',
    brand: 'StreetWear',
    price: 135,
    category: 'lifestyle',
    stock: 0,
    status: 'inactive',
  },
  {
    id: 6,
    name: 'Forest Trail',
    brand: 'OutdoorPro',
    price: 149,
    category: 'training',
    stock: 22,
    status: 'active',
  },
];

type FormData = {
  name: string;
  brand: string;
  price: string; // input text
  category: Product['category'];
  stock: string; // input text
};

const emptyForm: FormData = {
  name: '',
  brand: '',
  price: '',
  category: 'running',
  stock: '',
};

const STAT_ICONS = {
  products: require('../assets/icons/box.png'),
  active: require('../assets/icons/bar-chart.png'),
};

function titleCaseCategory(c: Product['category']) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}

export default function AdminScreen({ active, cartCount, onNavigate }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState<FormData>(emptyForm);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalRevenue = products.reduce(
      (sum, p) => sum + p.price * p.stock,
      0,
    );
    const activeProducts = products.filter(p => p.status === 'active').length;
    const lowStock = products.filter(p => p.stock < 20 && p.stock > 0).length;

    return [
      { label: 'Total Products', value: String(totalProducts), icon: '📦' },
      {
        label: 'Total Revenue',
        value: `$${totalRevenue.toLocaleString()}`,
        icon: '💲',
      },
      { label: 'Active Products', value: String(activeProducts), icon: '📈' },
      { label: 'Low Stock', value: String(lowStock), icon: '🟧' },
    ];
  }, [products]);

  const resetForm = () => setFormData(emptyForm);

  const openAdd = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      brand: p.brand,
      price: String(p.price),
      category: p.category,
      stock: String(p.stock),
    });
  };

  const closeModals = () => {
    setIsAddOpen(false);
    setEditingProduct(null);
    resetForm();
  };

  const validateForm = (): { ok: true } | { ok: false; message: string } => {
    if (!formData.name.trim())
      return { ok: false, message: 'Name is required.' };
    if (!formData.brand.trim())
      return { ok: false, message: 'Brand is required.' };

    const price = Number(formData.price);
    if (!Number.isFinite(price) || price <= 0)
      return { ok: false, message: 'Price must be > 0.' };

    const stock = Number(formData.stock);
    if (!Number.isFinite(stock) || stock < 0)
      return { ok: false, message: 'Stock must be >= 0.' };

    return { ok: true };
  };

  const handleAddProduct = () => {
    const v = validateForm();
    if (!v.ok) {
      Alert.alert('Invalid form', v.message);
      return;
    }

    const newId = products.length
      ? Math.max(...products.map(p => p.id)) + 1
      : 1;

    const price = Number(formData.price);
    const stock = Number(formData.stock);

    const newProduct: Product = {
      id: newId,
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      price,
      category: formData.category,
      stock,
      status: stock > 0 ? 'active' : 'inactive',
    };

    setProducts(prev => [...prev, newProduct]);
    closeModals();
  };

  const handleEditProduct = () => {
    if (!editingProduct) return;

    const v = validateForm();
    if (!v.ok) {
      Alert.alert('Invalid form', v.message);
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);

    setProducts(prev =>
      prev.map(p =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: formData.name.trim(),
              brand: formData.brand.trim(),
              price,
              category: formData.category,
              stock,
              status: stock > 0 ? 'active' : 'inactive',
            }
          : p,
      ),
    );

    closeModals();
  };

  const handleDelete = (id: number) => {
    Alert.alert(
      'Delete product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setProducts(prev => prev.filter(p => p.id !== id)),
        },
      ],
    );
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={cartCount} onNavigate={onNavigate} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.h1}>Admin Dashboard</Text>
          <Text style={styles.sub}>
            Manage your sneaker inventory and products
          </Text>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {stats.map(s => (
            <View key={s.label} style={styles.statCard}>
              <View style={styles.statRow}>
                <View>
                  <Text style={styles.statLabel}>{s.label}</Text>
                  <Text style={styles.statValue}>{s.value}</Text>
                </View>
                <Text style={styles.statIcon}>{s.icon}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Table Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Product Inventory</Text>

            <Pressable onPress={openAdd} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>＋ Add Product</Text>
            </Pressable>
          </View>

          {/* Table Head */}
          <View style={[styles.row, styles.headRow]}>
            <Text style={[styles.cell, styles.colId, styles.headText]}>ID</Text>
            <Text style={[styles.cell, styles.colName, styles.headText]}>
              Name
            </Text>
            <Text style={[styles.cell, styles.colBrand, styles.headText]}>
              Brand
            </Text>
            <Text style={[styles.cell, styles.colCategory, styles.headText]}>
              Category
            </Text>
            <Text style={[styles.cell, styles.colPrice, styles.headText]}>
              Price
            </Text>
            <Text style={[styles.cell, styles.colStock, styles.headText]}>
              Stock
            </Text>
            <Text style={[styles.cell, styles.colStatus, styles.headText]}>
              Status
            </Text>
            <Text style={[styles.cell, styles.colActions, styles.headText]}>
              Actions
            </Text>
          </View>

          {/* Table Body */}
          {products.map(p => (
            <View key={p.id} style={[styles.row, styles.bodyRow]}>
              <Text style={[styles.cell, styles.colId]}>{p.id}</Text>
              <Text style={[styles.cell, styles.colName]} numberOfLines={1}>
                {p.name}
              </Text>
              <Text style={[styles.cell, styles.colBrand]} numberOfLines={1}>
                {p.brand}
              </Text>
              <Text style={[styles.cell, styles.colCategory]}>
                {titleCaseCategory(p.category)}
              </Text>
              <Text style={[styles.cell, styles.colPrice]}>${p.price}</Text>

              <Text
                style={[
                  styles.cell,
                  styles.colStock,
                  p.stock === 0
                    ? styles.stockZero
                    : p.stock < 20
                    ? styles.stockLow
                    : styles.stockOk,
                ]}
              >
                {p.stock}
              </Text>

              <View style={[styles.cell, styles.colStatus]}>
                <View
                  style={[
                    styles.badge,
                    p.status === 'active'
                      ? styles.badgeActive
                      : styles.badgeInactive,
                  ]}
                >
                  <Text style={[styles.badgeText]}>{p.status}</Text>
                </View>
              </View>

              <View style={[styles.cell, styles.colActions, styles.actionsRow]}>
                <Pressable onPress={() => openEdit(p)} style={styles.iconBtn}>
                  <Text style={styles.iconBtnText}>✎</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleDelete(p.id)}
                  style={[styles.iconBtn, styles.iconBtnDanger]}
                >
                  <Text style={[styles.iconBtnText, styles.iconBtnDangerText]}>
                    🗑
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Modal */}
      <Modal
        visible={isAddOpen}
        transparent
        animationType="fade"
        onRequestClose={closeModals}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add New Product</Text>
            <ProductForm
              formData={formData}
              setFormData={setFormData}
              onCancel={closeModals}
              onSubmit={handleAddProduct}
              submitLabel="Add Product"
            />
          </View>
        </View>
      </Modal>

      {/* Edit Modal */}
      <Modal
        visible={!!editingProduct}
        transparent
        animationType="fade"
        onRequestClose={closeModals}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Product</Text>
            <ProductForm
              formData={formData}
              setFormData={setFormData}
              onCancel={closeModals}
              onSubmit={handleEditProduct}
              submitLabel="Save Changes"
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

function ProductForm({
  formData,
  setFormData,
  onSubmit,
  submitLabel,
  onCancel,
}: {
  formData: FormData;
  setFormData: (v: FormData) => void;
  onSubmit: () => void;
  submitLabel: string;
  onCancel: () => void;
}) {
  const categories: Product['category'][] = [
    'running',
    'basketball',
    'training',
    'lifestyle',
  ];

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Product Name</Text>
      <TextInput
        value={formData.name}
        onChangeText={t => setFormData({ ...formData, name: t })}
        placeholder="e.g., Air Classic White"
        style={styles.input}
      />

      <Text style={styles.label}>Brand</Text>
      <TextInput
        value={formData.brand}
        onChangeText={t => setFormData({ ...formData, brand: t })}
        placeholder="e.g., Premium"
        style={styles.input}
      />

      <Text style={styles.label}>Price ($)</Text>
      <TextInput
        value={formData.price}
        onChangeText={t => setFormData({ ...formData, price: t })}
        placeholder="129"
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.pillsRow}>
        {categories.map(c => {
          const active = formData.category === c;
          return (
            <Pressable
              key={c}
              onPress={() => setFormData({ ...formData, category: c })}
              style={[styles.pill, active && styles.pillActive]}
            >
              <Text style={[styles.pillText, active && styles.pillTextActive]}>
                {titleCaseCategory(c)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Stock Quantity</Text>
      <TextInput
        value={formData.stock}
        onChangeText={t => setFormData({ ...formData, stock: t })}
        placeholder="50"
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.formBtns}>
        <Pressable onPress={onCancel} style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Cancel</Text>
        </Pressable>

        <Pressable onPress={onSubmit} style={styles.primaryBtnWide}>
          <Text style={styles.primaryBtnText}>{submitLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { flex: 1, backgroundColor: '#ffffff' },
  container: { padding: 24, paddingBottom: 40 },

  header: { marginBottom: 20 },
  h1: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 6 },
  sub: { fontSize: 14, color: '#6b7280' },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 18,
  },
  statCard: {
    width: 260,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    padding: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  statLabel: { fontSize: 12, color: '#6b7280', marginBottom: 6 },
  statValue: { fontSize: 22, fontWeight: '800', color: '#111827' },
  statIcon: { fontSize: 26 },

  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },

  primaryBtn: {
    backgroundColor: '#0b1220',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  primaryBtnWide: {
    backgroundColor: '#0b1220',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flex: 1,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontWeight: '800', fontSize: 13 },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: 'center',
    width: 120,
  },
  secondaryBtnText: { color: '#111827', fontWeight: '700' },

  row: { flexDirection: 'row', alignItems: 'center' },
  headRow: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eef2f7',
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f7',
    marginTop: 6,
  },
  headText: { fontSize: 12, color: '#6b7280', fontWeight: '800' },

  bodyRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f7',
  },

  cell: { paddingHorizontal: 6, color: '#111827', fontSize: 13 },

  colId: { width: 40 },
  colName: { width: 220 },
  colBrand: { width: 140 },
  colCategory: { width: 120 },
  colPrice: { width: 80 },
  colStock: { width: 70 },
  colStatus: { width: 90 },
  colActions: { width: 110 },

  stockZero: { color: '#dc2626', fontWeight: '800' },
  stockLow: { color: '#f59e0b', fontWeight: '800' },
  stockOk: { color: '#16a34a', fontWeight: '800' },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  badgeActive: { backgroundColor: '#0b1220' },
  badgeInactive: { backgroundColor: '#e5e7eb' },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },

  actionsRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnText: { fontSize: 16, color: '#111827' },
  iconBtnDanger: { borderColor: '#fecaca' },
  iconBtnDangerText: { color: '#dc2626' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    width: 520,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 12,
  },

  form: { gap: 10 },
  label: { fontSize: 12, color: '#374151', fontWeight: '800', marginTop: 6 },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#ffffff',
  },

  pillsRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  pill: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillActive: { backgroundColor: '#0b1220', borderColor: '#0b1220' },
  pillText: { fontSize: 12, fontWeight: '800', color: '#111827' },
  pillTextActive: { color: '#ffffff' },

  formBtns: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 10,
  },
});
