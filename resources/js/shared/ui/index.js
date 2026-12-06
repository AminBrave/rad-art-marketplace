/**
 * Rademan design system — public entry point (Atomic Design).
 *   atoms/       Button, Heading, Text, Badge, inputs, Avatar, Separator, Progress
 *   molecules/   FormField, SectionHeader, Frame, CaptionPlate, LinkTile…
 *   organisms/   Band, PageHero
 * Legacy modules (layout, feedback, navigation, overlays) are re-exported
 * until they move into the layers above.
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
export { Skeleton } from './atoms/Skeleton';
export { ForwardIcon } from './atoms/Icons';
export { SelectField, Checkbox } from './controls';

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
export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription } from './Dialog';
export { Tooltip } from './Tooltip';
export { AlertDialog, AlertDialogTrigger, AlertDialogCancel, AlertDialogAction, AlertDialogContent, AlertDialogTitle, AlertDialogDescription } from './AlertDialog';
export { SkeletonLines, MediaImage, EmptyState, ErrorState, SuccessState, PermissionState, UploadFeedback } from './feedback';
export { FormFieldSkeleton, DashboardMetricSkeleton } from './skeletons';
// Deprecated wrappers: prefer plain Tailwind (flex/grid/p-4/font-bold/<em>/<kbd>/sr-only).
export { Box, Flex, Grid, Container, Section, Inset, Strong, Em, Code, Quote, Blockquote, AspectRatio, Card, Callout, Spinner, Kbd, AccessibleIcon, VisuallyHidden, Table, DataList, DataListItem } from './layout';
export { BrandLogo } from './BrandLogo';
