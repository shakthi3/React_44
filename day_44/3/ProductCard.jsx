import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
} from "@mui/material";

function ProductCard() {
  return (
    <Card
      sx={{
        width: 300,
        margin: "100px auto",
        padding: 1,
      }}
    >
      {/* Header */}
      <Typography variant="h5" sx={{ padding: 2 }}>
        Smart Watch
      </Typography>

      {/* Content */}
      <CardContent>
        <Typography variant="body1">
          Latest smart watch with fitness tracking and heart rate monitor.
        </Typography>

        <Typography variant="h6" color="primary" sx={{ marginTop: 2 }}>
          ₹2999
        </Typography>
      </CardContent>

      {/* Actions */}
      <CardActions>
        <Button variant="contained">Buy Now</Button>

        <Button variant="outlined">Add to Cart</Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
