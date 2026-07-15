import { Box, Typography } from "@mui/material";

export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode }) {
  return <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 1.5, sm: 2 }, alignItems: "flex-start", justifyContent: "space-between", mb: { xs: 2, sm: 3 } }}><Box>{eyebrow && <Typography color="primary" style={{ fontWeight: 800 }} variant="overline">{eyebrow}</Typography>}<Typography component="h1" variant="h2">{title}</Typography>{description && <Typography color="text.secondary" sx={{ mt: .75, maxWidth: 720 }}>{description}</Typography>}</Box>{action && <Box sx={{ width: { xs: "100%", sm: "auto" }, flexShrink: 0 }}>{action}</Box>}</Box>;
}
