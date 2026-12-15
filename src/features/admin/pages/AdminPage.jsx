import { useEffect, useState } from 'react'
import { Boxes, Folders, Package, Tags } from 'lucide-react'
import AdminLayout from '../components/AdminLayout.jsx'
import CategoriesPage from './categories/CategoriesPage.jsx'
import ProductsPage from './products/ProductsPage.jsx'
import VariantsPage from './variants/VariantsPage.jsx'
import AttributesPage from './attributes/AttributesPage.jsx'

const screens = [
    { href: '/admin', label: 'Categories', icon: Folders, page: CategoriesPage },
    { href: '/admin/products', label: 'Products', icon: Package, page: ProductsPage },
    { href: '/admin/variants', label: 'Variants', icon: Boxes, page: VariantsPage },
    { href: '/admin/attributes', label: 'Attributes', icon: Tags, page: AttributesPage },
]

export default function AdminPage() {
    const path = window.location.pathname.replace(/\/$/, '')
    const current = screens.find((item) => item.href === path) ?? screens[0]
    const Screen = current.page
    const [version, setVersion] = useState(0)
    useEffect(() => {
        document.title = `${current.label} · Shop Admin`
    }, [current])

    return (
        <AdminLayout screens={screens} current={current} onRefresh={() => setVersion((n) => n + 1)}>
            <Screen key={version} />
        </AdminLayout>
    )
}
