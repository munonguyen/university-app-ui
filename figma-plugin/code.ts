// Figma Plugin - Auto Create HANU Design System

const colors = {
  "Primary": { hex: "#4F46E5", rgb: { r: 79, g: 70, b: 229 } },
  "Accent": { hex: "#E8E5FF", rgb: { r: 232, g: 229, b: 255 } },
  "Background": { hex: "#FAF9F7", rgb: { r: 250, g: 249, b: 247 } },
  "Foreground": { hex: "#3F3F3F", rgb: { r: 63, g: 63, b: 63 } },
  "Muted": { hex: "#F3F3F3", rgb: { r: 243, g: 243, b: 243 } },
  "Border": { hex: "#EAEAEA", rgb: { r: 234, g: 234, b: 234 } },
  "Success": { hex: "#10B981", rgb: { r: 16, g: 185, b: 129 } },
  "Warning": { hex: "#F59E0B", rgb: { r: 245, g: 158, b: 11 } },
  "Error": { hex: "#EF4444", rgb: { r: 239, g: 68, b: 68 } }
};

const typography = {
  "H1": { size: 48, weight: 700, font: "Inter" },
  "H2": { size: 36, weight: 700, font: "Inter" },
  "H3": { size: 24, weight: 700, font: "Inter" },
  "Body": { size: 16, weight: 400, font: "Inter" },
  "Body Small": { size: 14, weight: 400, font: "Inter" },
  "Label": { size: 12, weight: 500, font: "Inter" }
};

async function createColorStyles() {
  const page = figma.currentPage;
  let colorCount = 0;

  for (const [name, color] of Object.entries(colors)) {
    const colorStyle = figma.createPaintStyle();
    colorStyle.name = `Color/${name}`;
    
    const paint: SolidPaint = {
      type: "SOLID",
      color: {
        r: color.rgb.r / 255,
        g: color.rgb.g / 255,
        b: color.rgb.b / 255
      },
      opacity: 1
    };
    
    colorStyle.paints = [paint];
    colorCount++;
  }
  
  return colorCount;
}

async function createTypographyStyles() {
  let typoCount = 0;

  for (const [name, typo] of Object.entries(typography)) {
    const textStyle = figma.createTextStyle();
    textStyle.name = `Typography/${name}`;
    textStyle.fontSize = typo.size;
    textStyle.fontName = { family: typo.font, style: "Regular" };
    textStyle.fontWeight = typo.weight;
    textStyle.lineHeight = { value: typo.size * 1.5, unit: "PIXELS" };
    
    typoCount++;
  }
  
  return typoCount;
}

async function createButton() {
  const group = figma.createFrame();
  group.name = "Button/Primary";
  group.resize(120, 44);
  
  const bg = figma.createRectangle();
  bg.fills = [{
    type: "SOLID",
    color: { r: 79/255, g: 70/255, b: 229/255 }
  }];
  bg.cornerRadius = 8;
  group.appendChild(bg);
  
  const text = figma.createText();
  text.fontName = { family: "Inter", style: "Regular" };
  text.fontSize = 16;
  text.characters = "Button";
  text.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
  group.appendChild(text);
  
  return group;
}

async function createCard() {
  const card = figma.createFrame();
  card.name = "Card";
  card.resize(300, 200);
  card.cornerRadius = 10;
  
  const bg = figma.createRectangle();
  bg.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
  bg.strokes = [{ type: "SOLID", color: { r: 234/255, g: 234/255, b: 234/255 } }];
  card.appendChild(bg);
  
  return card;
}

async function createComponents() {
  const page = figma.currentPage;
  let componentCount = 0;

  // Create Button
  const button = await createButton();
  page.appendChild(button);
  componentCount++;

  // Create Card
  const card = await createCard();
  card.x = 350;
  page.appendChild(card);
  componentCount++;

  return componentCount;
}

async function createPages() {
  const pagesNeeded = ["Home", "Schedule", "Analytics", "Mental Care", "Survey"];
  let pageCount = 0;

  for (const pageName of pagesNeeded) {
    const page = figma.createPage();
    page.name = pageName;
    pageCount++;
  }

  return pageCount;
}

// Main function
async function main() {
  try {
    figma.ui.postMessage({
      type: "status",
      message: "Creating design system..."
    });

    // Create colors
    const colorCount = await createColorStyles();
    figma.ui.postMessage({
      type: "progress",
      message: `✅ Created ${colorCount} colors`
    });

    // Create typography
    const typoCount = await createTypographyStyles();
    figma.ui.postMessage({
      type: "progress",
      message: `✅ Created ${typoCount} text styles`
    });

    // Create components
    const componentCount = await createComponents();
    figma.ui.postMessage({
      type: "progress",
      message: `✅ Created ${componentCount} components`
    });

    // Create pages
    const pageCount = await createPages();
    figma.ui.postMessage({
      type: "progress",
      message: `✅ Created ${pageCount} pages`
    });

    figma.ui.postMessage({
      type: "complete",
      message: "🎉 Design system created successfully!"
    });

  } catch (error) {
    figma.ui.postMessage({
      type: "error",
      message: error.message
    });
  }
}

// Listen for messages from UI
figma.ui.onmessage = async (message) => {
  if (message.type === "create") {
    await main();
  }
};

// Show UI
figma.showUI(__html__, { width: 400, height: 500 });
