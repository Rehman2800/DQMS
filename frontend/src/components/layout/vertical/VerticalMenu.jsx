'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Divider,
  Typography,
  Box,
  IconButton,
  useMediaQuery
} from '@mui/material'
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Menu as MenuIcon,
  Users,
  Settings,
  LayoutDashboard,
  Building2,
  PlusCircle,
  Monitor,
  Banknote
} from 'lucide-react'

// === Reusable design tokens ===
const COLORS = {
  primary: '#6d28d9',
  hoverBg: 'rgba(124,58,237,0.08)',
  activeBg: 'rgba(124,58,237,0.15)'
}
const SIZES = { mainItem: 38, subItem: 34 }

export default function Sidebar() {
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [openSections, setOpenSections] = useState({
    admin: false,
    branchAdmin: false,
    serviceAgent: false,
    user: false
  })
  const isMobile = useMediaQuery('(max-width:900px)')
  const pathname = usePathname()

  const toggleSection = (section) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }))

  const userRoles = ['admin', 'branchAdmin', 'serviceAgent', 'user']

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Toggle Button when closed */}
      {!drawerOpen && (
        <IconButton
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          sx={{
            position: 'fixed',
            top: 16,
            left: 16,
            zIndex: 1300,
            background: `linear-gradient(135deg, ${COLORS.primary}, #8b5cf6)`,
            color: 'white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            '&:hover': { background: 'linear-gradient(135deg, #7c3aed, #9d8aff)' }
          }}>
          <MenuIcon size={20} />
        </IconButton>
      )}

      {/* Sidebar Drawer */}
      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        anchor="left"
        open={drawerOpen}
        onClose={() => isMobile && setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 260,
            background: 'linear-gradient(160deg, #fafaff 0%, #ffffff 100%)',
            borderRight: `1px solid ${COLORS.hoverBg}`,
            boxShadow: '4px 0 12px rgba(0,0,0,0.08)',
            transition: 'all 0.3s ease'
          }
        }}>
        {/* Header */}
        <Box
          sx={{
            p: 2.2,
            px: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: `linear-gradient(135deg, ${COLORS.primary}, #7c3aed)`,
            color: 'white'
          }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            DQMS Panel
          </Typography>
          <IconButton
            aria-label="Close menu"
            sx={{ color: 'white', '&:hover': { background: 'rgba(255,255,255,0.2)' } }}
            onClick={() => setDrawerOpen(false)}>
            <ChevronLeft size={18} />
          </IconButton>
        </Box>

        {/* === Menu List === */}
        <List sx={{ mt: 1, flexGrow: 1, px: 1 }}>
          {/* ADMIN SECTION */}
          {userRoles.includes('admin') && (
            <>
              <SectionLabel text="Admin Section" />
              <CollapsibleSection
                title="Admin"
                icon={<Users size={18} />}
                open={openSections.admin}
                onClick={() => toggleSection('admin')}>
                <SubItem
                  icon={<LayoutDashboard size={16} />}
                  text="Dashboard"
                  href="/admin"
                  active={pathname === '/admin'}
                />
                <NestedMenu
                  title="Branch Management"
                  icon={<Building2 size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/admin/dashboard/branch' },
                    { label: 'Add Branch', href: '/admin/forms/add-branch' }
                  ]}
                />
                <NestedMenu
                  title="Branch Admin Management"
                  icon={<Settings size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/admin/dashboard/branch-admin' }
                  ]}
                />
                <NestedMenu
                  title="Service Management"
                  icon={<Settings size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/admin/dashboard/service' },
                    { label: 'Add Service', href: '/admin/forms/add-service' }
                  ]}
                />
              </CollapsibleSection>
              <Divider sx={{ my: 1 }} />
            </>
          )}

          {/* BRANCH ADMIN SECTION */}
          {userRoles.includes('branchAdmin') && (
            <>
              <SectionLabel text="Branch Admin" />
              <CollapsibleSection
                title="Branch Admin"
                icon={<Monitor size={18} />}
                open={openSections.branchAdmin}
                onClick={() => toggleSection('branchAdmin')}>
                <SubItem
                  icon={<LayoutDashboard size={16} />}
                  text="Dashboard"
                  href="/branch-admin"
                  active={pathname === '/branch-admin'}
                />
                <NestedMenu
                  title="Counter Management"
                  icon={<Banknote size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/branch-admin/dashboard/counter' },
                    { label: 'Add Counter', href: '/branch-admin/form/add-counter' }
                  ]}
                />
                <NestedMenu
                  title="Redirected Clients"
                  icon={<Settings size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/branch-admin/dashboard/redirect-customer' }
                  ]}
                />
                <NestedMenu
                  title="Agent Management"
                  icon={<Settings size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/branch-admin/dashboard/service-agent' }
                  ]}
                />
                <NestedMenu
                  title="Service Management"
                  icon={<Settings size={16} />}
                  items={[
                    { label: 'Dashboard', href: '/branch-admin/dashboard/service' }
                  ]}
                />
              </CollapsibleSection>
              <Divider sx={{ my: 1 }} />
            </>
          )}



        {/* Service Agent SECTION */}
        {userRoles.includes('serviceAgent') && (
          <>
            <SectionLabel text="Service Agent" />
            <CollapsibleSection
              title="Service Agent"
              icon={<Monitor size={18} />}
              open={openSections.serviceAgent}
              onClick={() => toggleSection('serviceAgent')}>
              <SubItem
                icon={<LayoutDashboard size={16} />}
                text="Dashboard"
                href="/service-agent"
                active={pathname === '/service-agent'}
              />
              <NestedMenu
                title="Counter Management"
                icon={<Banknote size={16} />}
                items={[
                  { label: 'Dashboard', href: '/branch-admin/dashboard/counter' },
                  { label: 'Add Counter', href: '/branch-admin/form/add-counter' }
                ]}
              />
              <NestedMenu
                title="Redirected Clients"
                icon={<Settings size={16} />}
                items={[
                  { label: 'Dashboard', href: '/branch-admin/dashboard/redirect-customer' }
                ]}
              />
              <NestedMenu
                title="Agent Management"
                icon={<Settings size={16} />}
                items={[
                  { label: 'Dashboard', href: '/branch-admin/dashboard/service-agent' }
                ]}
              />
              <NestedMenu
                title="Service Management"
                icon={<Settings size={16} />}
                items={[
                  { label: 'Dashboard', href: '/branch-admin/dashboard/service' }
                ]}
              />
            </CollapsibleSection>
            <Divider sx={{ my: 1 }} />
          </>
        )}
      </List>

        {/* Footer */}
        <Box
          sx={{
            textAlign: 'center',
            py: 1.5,
            fontSize: '0.75rem',
            color: '#6b7280',
            borderTop: '1px solid rgba(0,0,0,0.05)'
          }}>
          © 2025 DQMS
        </Box>
      </Drawer>
    </Box>
  )
}

/* ===== Helper Components ===== */
function SectionLabel({ text }) {
  return (
    <Typography
      variant="caption"
      sx={{
        ml: 3,
        mb: 0.5,
        fontWeight: 600,
        color: COLORS.primary,
        textTransform: 'uppercase',
        letterSpacing: 0.5
      }}>
      {text}
    </Typography>
  )
}

function CollapsibleSection({ title, icon, open, onClick, children }) {
  return (
    <>
      <ListItemButton
        onClick={onClick}
        sx={{
          mx: 1,
          borderRadius: 2,
          py: 0.5,
          minHeight: SIZES.mainItem,
          '&:hover': { background: COLORS.hoverBg }
        }}>
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>
        <ListItemText
          primary={title}
          primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}
        />
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box sx={{ pl: 2 }}>{children}</Box>
      </Collapse>
    </>
  )
}

function SubItem({ icon, text, href, active }) {
  return (
    <Link href={href || '#'} style={{ textDecoration: 'none', color: 'inherit' }}>
      <ListItemButton
        sx={{
          pl: 6,
          py: 0.7,
          mx: 1,
          borderRadius: 2,
          background: active ? COLORS.activeBg : 'transparent',
          '&:hover': {
            background: COLORS.hoverBg,
            transform: 'translateX(4px)'
          }
        }}>
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>
        <ListItemText
          primary={text}
          primaryTypographyProps={{ fontSize: '0.9rem' }}
        />
      </ListItemButton>
    </Link>
  )
}

function NestedMenu({ title, icon, items }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <ListItemButton
        onClick={() => setOpen(!open)}
        sx={{
          pl: 6,
          mx: 1,
          py: 0.5,
          borderRadius: 2,
          '&:hover': { background: COLORS.hoverBg }
        }}>
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>
        <ListItemText primary={title} primaryTypographyProps={{ fontSize: '0.9rem' }} />
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        {items.map((item, i) => (
          <Link key={i} href={item.href || '#'} style={{ textDecoration: 'none', color: 'inherit' }}>
            <ListItemButton
              sx={{
                pl: 8,
                py: 0.65,
                mx: 1,
                borderRadius: 2,
                background: pathname === item.href ? COLORS.activeBg : 'transparent',
                '&:hover': { background: COLORS.hoverBg, transform: 'translateX(4px)' }
              }}>
              <PlusCircle size={15} color="#10b981" style={{ marginRight: 8 }} />
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: '0.85rem' }}
              />
            </ListItemButton>
          </Link>
        ))}
      </Collapse>
    </>
  )
}
