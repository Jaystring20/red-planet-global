# 🎖️ Regulatory Logos Download & Setup Instructions

**Project:** Red Planet Global  
**Task:** Download official regulatory logos and place them in the project structure  
**Folder Destination:** `public/img/certifications/`

---

## Step 1: Create the Certification Logos Folder

```bash
cd red-planet-global
mkdir -p public/img/certifications
```

This creates the folder where all logos will be stored.

---

## Step 2: Download Official Logos

Download **exactly 6 logos** from these official sources. Use **PNG format with transparency** (high resolution, 300+ DPI preferred).

### Logo 1: NAFDAC
- **Organization:** National Agency for Food and Drug Administration and Control (Nigeria)
- **Website:** https://www.nafdac.gov.ng
- **Location on site:** Look for "About," "Media Center," or "Contact" section
- **Download:** Official NAFDAC logo/seal
- **Save as:** `nafdac.webp` (after optimization)

### Logo 2: SONCAP
- **Organization:** Standards Organisation of Nigeria Conformity Assessment Programme
- **Website:** https://www.son.gov.ng
- **Location on site:** "Products & Services" or "SONCAP" page
- **Download:** Official SONCAP certification mark
- **Save as:** `soncap.webp` (after optimization)

### Logo 3: SON
- **Organization:** Standards Organisation of Nigeria
- **Website:** https://www.son.gov.ng
- **Location on site:** "About SON" or branding section
- **Download:** Official SON logo
- **Save as:** `son.webp` (after optimization)

### Logo 4: ISO 13485
- **Organization:** International Organization for Standardization
- **Website:** https://www.iso.org/iso-13485-medical-devices-quality-management.html
- **Location on site:** ISO 13485 page → "Certification Mark" or "Logo" section
- **Download:** Official ISO 13485 certification mark (standard design)
- **Save as:** `iso-13485.webp` (after optimization)

### Logo 5: ISO 9001
- **Organization:** International Organization for Standardization
- **Website:** https://www.iso.org/iso-9001-quality-management.html
- **Location on site:** ISO 9001 page → "Certification Mark" or "Logo" section
- **Download:** Official ISO 9001 certification mark (standard design)
- **Save as:** `iso-9001.webp` (after optimization)

### Logo 6: NNRA
- **Organization:** Nigerian Nuclear Regulatory Authority
- **Website:** https://www.nnra.gov.ng
- **Location on site:** "About," "Media," or "Downloads" section
- **Download:** Official NNRA logo
- **Save as:** `nnra.webp` (after optimization)

---

## Step 3: Optimize Images to WebP Format

After downloading all 6 PNG logos, optimize them using one of these tools:

### Option A: TinyPNG (Recommended - Easiest)
1. Go to https://tinypng.com
2. Upload each PNG logo one by one
3. Download the optimized WebP version
4. Target size: 15-30 KB per logo

### Option B: ImageOptim (Mac) or FileOptimizer (Windows)
1. Download and install the tool
2. Drag and drop PNG files
3. Export as WebP format
4. Target size: 15-30 KB per logo

### Image Specifications:
- **Format:** WebP
- **Height:** 120px (maintain aspect ratio - width will adjust)
- **Quality:** High (75-85%)
- **Target file size:** 15-30 KB per logo
- **Background:** Transparent (PNG before conversion)

---

## Step 4: Resize All Images to 120px Height

Before or after WebP conversion, ensure all logos are resized to:
- **Height:** 120 pixels
- **Width:** Maintain aspect ratio (will vary per logo)
- **Tool:** Photoshop, GIMP, or online tools like Pixlr/Photopea

### Quick Online Resizer:
- https://pixlr.com/editor (free, no account needed)
- Load PNG → Image → Scale Image → Set Height to 120px → Save as WebP

---

## Step 5: Place Logos in Project Folder

Copy all **6 optimized WebP files** into:

```
red-planet-global/public/img/certifications/
```

**Expected folder structure:**

```
red-planet-global/
├── public/
│   └── img/
│       └── certifications/
│           ├── nafdac.webp          (120px height, ~20-25 KB)
│           ├── soncap.webp          (120px height, ~18-22 KB)
│           ├── son.webp             (120px height, ~15-20 KB)
│           ├── iso-13485.webp       (120px height, ~12-18 KB)
│           ├── iso-9001.webp        (120px height, ~12-18 KB)
│           └── nnra.webp            (120px height, ~18-25 KB)
```

---

## Step 6: Verify File Sizes & Quality

Before submitting, check:
- ✅ All 6 files are present
- ✅ All files are in WebP format
- ✅ All files are 120px height
- ✅ All file sizes are 15-30 KB
- ✅ All logos are visible and clear (no corruption)
- ✅ Transparent backgrounds preserved

---

## Step 7: Confirmation Message

Once all files are placed in `public/img/certifications/`, send this message:

> "All 6 logos downloaded and optimized:
> - ✅ nafdac.webp
> - ✅ soncap.webp
> - ✅ son.webp
> - ✅ iso-13485.webp
> - ✅ iso-9001.webp
> - ✅ nnra.webp
>
> All files are in: `public/img/certifications/`
> All files are 120px height and optimized to WebP"

---

## Troubleshooting

**"I can't find the logo on the website"**
- Look for "Media Kit," "Brand Guidelines," "About," "Contact," or "Downloads" sections
- If unavailable, try searching "Organization Name logo" + "PNG" on Google Images, but verify it's from official source

**"The file won't convert to WebP"**
- Use TinyPNG (simplest method)
- Or use online tool: https://cloudconvert.com (upload PNG, select WebP output)

**"The logo looks blurry at 120px"**
- Download a higher resolution version from the source (aim for 300+ DPI original)
- Vector/SVG logos scale better than raster

**"File size is larger than 30 KB"**
- Reduce quality setting in optimization tool (70-75% instead of 85-90%)
- Or crop unnecessary whitespace before resizing

---

## Contact When Complete

Once all files are in place and verified, reply with the confirmation message above, and I'll proceed with:
1. ✅ Updating the code to display logos
2. ✅ Creating the professional logo grid on homepage
3. ✅ Deploying to Vercel
4. ✅ Live verification

---

**Total Time Expected:** 30-45 minutes for download, optimize, and placement

**Questions?** Let me know if anything is unclear!
