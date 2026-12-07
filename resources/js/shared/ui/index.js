/**
 * Rademan design system — public entry point (Atomic Design).
 *   atoms/       Button, Heading, Text, Badge, inputs, Avatar, Separator, Progress
 *   molecules/   FormField, SectionHeader, Frame, CaptionPlate, LinkTile…
 *   organisms/   Band, PageHero
 * Only BrandLogo remains outside the layers; deprecated.jsx holds thin wrappers pending removal.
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
export { Container, Section } from './organisms/Container';
export { Container as PageContainer } from './organisms/Container';

// Legacy modules awaiting migration
export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription } from './organisms/Dialog';
export { Tooltip, TooltipProvider } from './atoms/Tooltip';
export { AlertDialog, AlertDialogTrigger, AlertDialogCancel, AlertDialogAction, AlertDialogContent, AlertDialogTitle, AlertDialogDescription } from './organisms/AlertDialog';
export { EmptyState, ErrorState, SuccessState, PermissionState } from './molecules/States';
export { UploadFeedback } from './molecules/UploadFeedback';
export { MediaImage } from './molecules/MediaImage';
export { FormFieldSkeleton, DashboardMetricSkeleton } from './molecules/Skeletons';
export { Card, Callout } from './molecules/Card';
export { Spinner } from './atoms/Spinner';
export { Table, DataList, DataListItem } from './molecules/DataDisplay';
// Deprecated wrappers: prefer plain Tailwind and HTML (see deprecated.jsx).
export { Box, Flex, Grid, Inset, Strong, Em, Code, Quote, Blockquote, AspectRatio, Kbd, AccessibleIcon, VisuallyHidden } from './deprecated';
export { BrandLogo } from './BrandLogo';
