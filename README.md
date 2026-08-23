# ShopEase — DCIT 324 Assignment 3

A small React Native (Expo) shopping app: product catalogue, product details,
and cart, built with reusable components, state, and navigation, based on the
ShopEase Figma UI kit.

## Setup

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS) or press `a` / `i` in the
terminal for an emulator.

## Structure

```
App.js                        # NavigationContainer + CartProvider root
src/
  components/ProductCard.js   # reusable card, driven entirely by props
  context/CartContext.js      # shared cart state (add/remove/total)
  data/products.js            # sample product catalogue array
  navigation/
    HomeStack.js              # stack: Home list -> Product Details
    RootTabs.js               # bottom tabs: Home, Cart, Profile
  screens/
    HomeScreen.js             # product grid (maps products.js)
    ProductDetailsScreen.js   # quantity selector (state) + Add to Cart
    CartScreen.js             # lists items added to cart
    ProfileScreen.js          # placeholder profile tab
  theme/colors.js             # flat colour palette from the Figma design
```

## How the requirements map to the code

- **Reusable card component** — `ProductCard` receives `image`, `name`,
  `price`, `rating`, and `onPress` as props.
- **Home screen / product grid** — `HomeScreen` maps over `products.js` and
  renders a `ProductCard` per item in a 2-column `FlatList`.
- **Bottom tab navigator** — `RootTabs` (Home, Cart, Profile).
- **Stack navigator + route params** — `HomeStack` pushes
  `ProductDetailsScreen`, which reads the tapped product from
  `route.params.product`.
- **Quantity selector with state** — `ProductDetailsScreen` keeps `quantity`
  in `useState`, with increase/decrease buttons.
- **Add to Cart** — calls `addToCart` from `CartContext`, which the `Cart`
  tab reads to display items and total.
