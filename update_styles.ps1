$content = Get-Content "c:\Users\ACER\OneDrive\Desktop\fifa project\css\styles.css" -Raw

$content = $content -replace "'Outfit'", "'Bebas Neue'"
$content = $content -replace "'Inter'", "'Montserrat'"
$content = $content -replace "https://fonts.googleapis.com/css2\?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap", "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700;800&display=swap"

$content = $content -replace "--bg-primary: #0a0e1a;", "--bg-primary: #000000;"
$content = $content -replace "--bg-secondary: #111827;", "--bg-secondary: #111111;"
$content = $content -replace "--accent-gold: #D4AF37;", "--accent-gold: #00FF00;"
$content = $content -replace "--accent-gold-light: #F0D060;", "--accent-gold-light: #33FF33;"
$content = $content -replace "--accent-gradient: linear-gradient\(135deg, #667eea 0%, #764ba2 100%\);", "--accent-gradient: linear-gradient(135deg, #FF00FF 0%, #00FFFF 100%);"
$content = $content -replace "rgba\(212, 175, 55", "rgba(0, 255, 0"

# Add hero image
$heroCss = @"
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  padding: 120px var(--space-lg) var(--space-3xl);
  overflow: hidden;
  background-image: url('file:///C:/Users/ACER/.gemini/antigravity/brain/ffbc16a7-49fa-4820-bc7e-845667704d44/media__1780500443419.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}
.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  z-index: 0;
}
.hero > * {
  z-index: 1;
  position: relative;
}
"@

$content = $content -replace "(?s)\.hero \{.*?\n\}", $heroCss

Set-Content -Path "c:\Users\ACER\OneDrive\Desktop\fifa project\css\styles.css" -Value $content
