# Logo Replacement Instructions

## How to Replace the Logo with Your Custom Logo

### 1. Prepare Your Logo
- **Format**: PNG, SVG, or JPG (SVG recommended for best quality)
- **Size**: Recommended 60x60 pixels or larger (will be scaled automatically)
- **Background**: Transparent background preferred for PNG/SVG

### 2. Replace the Logo File
- Replace the file `public/logo-placeholder.svg` with your custom logo
- Keep the same filename or update the references in the code
- **Important**: Make sure your logo file is in the `public/` folder

### 3. Update References (if you change the filename)
If you want to use a different filename, update these files:

#### In `src/App.tsx` (line ~61):
```tsx
<img 
  src="/your-logo-name.png" 
  alt="School Logo" 
  style={{ width: '50px', height: '50px' }}
/>
```

#### In `src/components/FeeReceipt.tsx` (line ~46):
```tsx
<img 
  src="/your-logo-name.png" 
  alt="School Logo" 
  style={{ width: '80px', height: '80px' }}
/>
```

### 4. Adjust Logo Size (if needed)
You can modify the logo size by changing the `width` and `height` in the style attributes:

- **App Header**: Currently 50x50 pixels
- **Receipt**: Currently 80x80 pixels

### 5. Logo Locations
Your logo will appear in:
- ✅ App header (top left, next to school name)
- ✅ Receipt header (centered, above school name)

### Example Logo Files
You can use any of these formats:
- `logo.png`
- `logo.svg` 
- `logo.jpg`
- `school-logo.png`

Just make sure to update the file path in the code if you change the name from `logo-placeholder.svg`.
