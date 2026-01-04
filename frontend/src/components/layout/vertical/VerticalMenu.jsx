'use client'

import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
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
  LayoutDashboard,
  Monitor,
  ShieldCheck,
  Wrench,
  GitBranch,
  Route,
  UserSquare,
  ListChecks,
  Layers,
  Plus,
  List as ListIcon,
  PanelBottom
} from 'lucide-react'
import { useLoader } from '@/context/LoaderContext'


/* ===== Design Tokens ===== */
const COLORS = {
  primary: '#6d28d9',
  surface: '#ffffff',
  border: '#e5e7eb',
  hover: 'rgba(109,40,217,0.08)',
  active: 'rgba(109,40,217,0.15)'
}

const SIZES = {
  mainItem: 40
}

export default function Sidebar() {
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [openSections, setOpenSections] = useState({
    admin: false,
    manager: false,
    serviceAgent: false
  })

  const pathname = usePathname()
  const isMobile = useMediaQuery('(max-width:900px)')

  const toggleSection = section =>
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))


  const userCookie = Cookies.get('user');
  const [user, setUser] = useState()
  useEffect(() => {
    try {
      setUser(userCookie ? JSON.parse(userCookie) : null)
    } catch (e) {
      setUser(null)
    }
  }, [])


  return (
    <Box sx={{ display: 'flex' }}>
      {!drawerOpen && (
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{
            position: 'fixed',
            top: 16,
            left: 16,
            zIndex: 1500,
            background: COLORS.primary,
            color: 'white'
          }}
        >
          <MenuIcon size={20} />
        </IconButton>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        anchor="left"
        open={drawerOpen}
        onClose={() => isMobile && setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 260,
            background: COLORS.surface,
            borderRight: `1px solid ${COLORS.border}`,
            boxShadow: '3px 0 12px rgba(0,0,0,0.05)'
          }
        }}
      >
        {/* ===== Header ===== */}
        <Box
          sx={{
            p: 2.5,
            px: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: 0.3,
                color: COLORS.primary
              }}
            >
              DQMS Panel
            </Typography>

            <Box
              sx={{
                width: 32,
                height: 3,
                background: COLORS.primary,
                borderRadius: 10,
                mt: 0.5
              }}
            />
          </Box>

          <IconButton sx={{ color: COLORS.primary }} onClick={() => setDrawerOpen(false)}>
            <ChevronLeft size={18} />
          </IconButton>
        </Box>

        {/* ===== Menu ===== */}
        <List sx={{ mt: 2, px: 1 }}>
          {/* ADMIN SECTION */}
          {user?.employees?.role === 'admin' && (
            <>
              <SectionLabel text="Admin Section" />

              <CollapsibleSection
                title="Admin"
                icon={<Users size={18} />}
                open={openSections.admin}
                onClick={() => toggleSection('admin')}
              >
                <SubItem
                  icon={<LayoutDashboard size={16} />}
                  text="Dashboard"
                  href="/admin"
                  active={pathname === '/admin'}
                />

                <NestedMenu
                  title="Branch Management"
                  icon={<GitBranch size={16} />}
                  items={[
                    { label: 'Summary', href: '/admin/dashboard/branch', icon: <ListIcon size={14} /> },
                    { label: 'Add Branch', href: '/admin/forms/add-branch', icon: <Plus size={14} /> }
                  ]}
                />

                <NestedMenu
                  title="Service Management"
                  icon={<Wrench size={16} />}
                  items={[
                    { label: 'Summary', href: '/admin/dashboard/service', icon: <ListIcon size={14} /> },
                    { label: 'Add Service', href: '/admin/forms/add-service', icon: <Plus size={14} /> }
                  ]}
                />

                <NestedMenu
                  title="Employee Management"
                  icon={<ShieldCheck size={16} />}
                  items={[
                    { label: 'Employees', href: '/admin/dashboard/employee', icon: <ListIcon size={14} /> },
                    { label: 'Managers', href: '/admin/dashboard/manager', icon: <ListIcon size={14} /> }
                  ]}
                />

              </CollapsibleSection>

              <Divider sx={{ my: 1.5 }} />
            </>
          )}

          {/* BRANCH ADMIN SECTION */}
          {user?.employees?.role === 'manager' && (
            <>
              <SectionLabel text="Manager" />

              <CollapsibleSection
                title="Manager"
                icon={<Monitor size={18} />}
                open={openSections.manager}
                onClick={() => toggleSection('manager')}
              >
                <SubItem
                  icon={<LayoutDashboard size={16} />}
                  text="Dashboard"
                  href="/manager"
                  active={pathname === '/manager'}
                />

                <NestedMenu
                  title="Counter Management"
                  icon={<ListChecks size={16} />}
                  items={[
                    { label: 'Summary', href: '/manager/counter', icon: <ListIcon size={14} /> },
                    { label: 'Add Counter', href: '/manager/counter/form/add-counter', icon: <Plus size={14} /> }
                  ]}
                />

                <NestedMenu
                  title="Redirected Clients"
                  icon={<Route size={16} />}
                  items={[
                    { label: 'Summary', href: '/manager/redirect-customer', icon: <ListIcon size={14} /> }
                  ]}
                />

                <NestedMenu
                  title="Agent Management"
                  icon={<UserSquare size={16} />}
                  items={[
                    { label: 'Summary', href: '/manager/service-agent', icon: <ListIcon size={14} /> }
                  ]}
                />

                <NestedMenu
                  title="Service Management"
                  icon={<Layers size={16} />}
                  items={[
                    { label: 'Summary', href: '/manager/service', icon: <ListIcon size={14} /> }
                  ]}
                />
              </CollapsibleSection>

              <Divider sx={{ my: 1.5 }} />
            </>
          )}

          {/* SERVICE AGENT SECTION */}
          {user?.employees?.role === 'service_agent' && (
            <>
              <SectionLabel text="Service Agent" />

              <CollapsibleSection
                title="Service Agent"
                icon={<Users size={18} />}
                open={openSections.serviceAgent}
                onClick={() => toggleSection('serviceAgent')}
              >
                <SubItem
                  icon={<LayoutDashboard size={16} />}
                  text="Dashboard"
                  href="/service-agent"
                  active={pathname === '/service-agent'}
                />

                <SubItem
                  icon={<PanelBottom size={16} />}
                  text="Work Panel"
                  href="/service-agent/dashboard/work-panel"
                  active={pathname === '/service-agent/dashboard/work-panel'}
                />
              </CollapsibleSection>

              <Divider sx={{ my: 1.5 }} />
            </>
          )}
        </List>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', py: 2, color: '#6b7280', fontSize: '0.8rem' }}>
          © 2025 DQMS
        </Box>
      </Drawer>
    </Box>
  )
}

/* ===== SUB COMPONENTS ===== */

function SectionLabel({ text }) {
  return (
    <Typography
      variant="caption"
      sx={{
        ml: 2.5,
        mb: 0.8,
        fontWeight: 600,
        color: COLORS.primary,
        textTransform: 'uppercase',
        letterSpacing: 0.5
      }}
    >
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
          minHeight: SIZES.mainItem,
          '&:hover': { background: COLORS.hover }
        }}
      >
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>

        <ListItemText
          primary={title}
          primaryTypographyProps={{ fontWeight: 600, fontSize: '0.92rem' }}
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
  const { setLoading } = useLoader();
  const pathname = usePathname();

  const handleClick = () => {
    if (pathname !== href)
      setLoading(true)
  };

  return (
    <Link href={href} onClick={handleClick} style={{ textDecoration: 'none', color: 'inherit' }}>
      <ListItemButton
        sx={{
          pl: 6,
          mx: 1,
          borderRadius: 2,
          background: active ? COLORS.active : 'transparent',
          '&:hover': { background: COLORS.hover }
        }}
      >
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>
        <ListItemText primary={text} primaryTypographyProps={{ fontSize: '0.9rem' }} />
      </ListItemButton>
    </Link>
  )
}

function NestedMenu({ title, icon, items }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { setLoading } = useLoader();

  return (
    <>
      <ListItemButton
        onClick={() => setOpen(!open)}
        sx={{
          pl: 6,
          mx: 1,
          borderRadius: 2,
          '&:hover': { background: COLORS.hover }
        }}
      >
        <Box sx={{ color: COLORS.primary, mr: 1 }}>{icon}</Box>
        <ListItemText primary={title} primaryTypographyProps={{ fontSize: '0.9rem' }} />
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        {items.map((item, idx) => (
          <Link
            href={item.href}
            key={idx}
            style={{ textDecoration: 'none', color: 'inherit' }}
            onClick={() => {
              // 2. Only show loading if we are navigating to a DIFFERENT page
              if (pathname !== item.href) {
                setLoading(true);
              }
            }}
          >
            <ListItemButton
              sx={{
                pl: 8,
                mx: 1,
                borderRadius: 2,
                background: pathname === item.href ? COLORS.active : 'transparent',
                '&:hover': { background: COLORS.hover }
              }}
            >
              <Box sx={{ color: COLORS.primary, mr: 1 }}>{item.icon}</Box>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.85rem' }} />
            </ListItemButton>
          </Link>
        ))}
      </Collapse>
    </>
  );
}
