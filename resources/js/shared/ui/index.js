/**
 * Rademan design system — public entry point (Atomic Design).
 *   atoms/       Button, Heading, Text, Badge, inputs, Avatar, Separator, Progress
 *   molecules/   FormField, SectionHeader, Frame, CaptionPlate, LinkTile…
 *   organisms/   Band, PageHero
 * Only the layout wrappers (layout.jsx) and BrandLogo remain as legacy modules.
 */

// Atoms
export { Button, ButtonLink, IconButton, buttonVariants, buttonStyles } from './atoms/Button';
export { Heading, Text, Eyebrow, TextLink } from './atoms/Typography';
export { Badge, StatusBadge, badgeVariants } from './atoms/Badge';
export { CountBadge } from './atoms/CountBadge';
export { TextInput, TextareaField, FileInput, NativeSelect, controlStyles } from './atoms/Inputs';
export { Avatar } from './atoms/Avatar';
export { Separator } from './atoms/Separator';
export { Progress } from './atoms/Progress';
export { Skeleton, SkeletonLines } from './atoms/Skeleton';
export { ForwardIcon } from './atoms/Icons';
export { SelectField } from './atoms/Select';
export { Checkbox } from './atoms/Checkbox';

// Molecules
export { FormField, SearchField } from './molecules/FormField';
export { SectionHeader } from './molecules/SectionHeader';
export { Surface, DashboardMetricCard } from './molecules/Surface';
export { Frame, CaptionPlate, LinkTile } from './molecules/Gallery';
export { Notice } from './molecules/Notice';
export { Fact, StatGroup } from './molecules/StatGroup';
export { FilterTabs } from './molecules/FilterTabs';
export { Tabs, TabsList, TabsTrigger, TabsContent, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, Breadcrumbs, Pagination } from './molecules/Navigation';
export { Toast, toast } from './molecules/Toast';

// Organisms
export { Band } from './organisms/Band';
export { WorkspacePage } from './organisms/WorkspacePage';
export { Toaster } from './organisms/Toaster';
export { PageHero, PageHeader, WorkspaceHero } from './organisms/PageHero';
export { Container as PageContainer } from './layout';

// Legacy modules awaiting migration
export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription } from './organisms/Dialog';
export { Tooltip, TooltipProvider } from './atoms/Tooltip';
export { AlertDialog, AlertDialogTrigger, AlertDialogCancel, AlertDialogAction, AlertDialogContent, AlertDialogTitle, AlertDialogDescription } from './organisms/AlertDialog';
export { EmptyState, ErrorState, SuccessState, PermissionState } from './molecules/States';
export { UploadFeedback } from './molecules/UploadFeedback';
export { MediaImage } from './molecules/MediaImage';
export { FormFieldSkeleton, DashboardMetricSkeleton } from './molecules/Skeletons';
// Deprecated wrappers: prefer plain Tailwind (flex/grid/p-4/font-bold/<em>/<kbd>/sr-only).
export { Box, Flex, Grid, Container, Section, Inset, Strong, Em, Code, Quote, Blockquote, AspectRatio, Card, Callout, Spinner, Kbd, AccessibleIcon, VisuallyHidden, Table, DataList, DataListItem } from './layout';
export { BrandLogo } from './BrandLogo';
