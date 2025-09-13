#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

function runCommand(command, description) {
  try {
    console.log(`🔄 ${description}...`);
    execSync(command, { stdio: 'inherit' });
    return true;
  } catch (error) {
    console.error(`❌ Error: ${description} failed`);
    console.error(error.message);
    return false;
  }
}

async function pushToMain() {
  console.log('🚀 Pushing changes to GitHub main branch...\n');
  
  // Check if git is initialized
  try {
    execSync('git status', { stdio: 'ignore' });
  } catch (error) {
    console.error('❌ Git repository not initialized. Run: npm run create-repo first');
    process.exit(1);
  }
  
  // Check if remote origin exists
  try {
    execSync('git remote get-url origin', { stdio: 'ignore' });
  } catch (error) {
    console.error('❌ No remote origin found. Run: npm run create-repo first');
    process.exit(1);
  }
  
  console.log('📋 Git Status:');
  try {
    execSync('git status --porcelain', { stdio: 'inherit' });
  } catch (error) {
    // Continue if git status fails
  }
  
  const steps = [
    {
      command: 'git add .',
      description: 'Adding all files to staging'
    },
    {
      command: 'git commit -m "🚀 Initial commit: AI-powered portfolio website\n\n✨ Features:\n- Responsive design for all devices\n- AI automation showcase with interactive workflows\n- Smooth navigation with dual tab/scroll system\n- Modern animations and transitions\n- Mobile-optimized user experience\n- Professional portfolio sections\n\n🔧 Tech Stack:\n- Next.js 14 with TypeScript\n- Tailwind CSS for styling\n- Framer Motion for animations\n- Lucide React for icons\n- Custom AI workflow visualizations"',
      description: 'Committing changes'
    },
    {
      command: 'git branch -M main',
      description: 'Setting main branch'
    },
    {
      command: 'git push -u origin main',
      description: 'Pushing to GitHub'
    }
  ];
  
  for (const step of steps) {
    if (!runCommand(step.command, step.description)) {
      console.log('\n❌ Push failed. Please check the errors above.');
      process.exit(1);
    }
  }
  
  console.log('\n🎉 Successfully pushed to GitHub!');
  console.log('\n📝 Next steps for Cloudflare Pages deployment:');
  console.log('1. Go to https://dash.cloudflare.com/');
  console.log('2. Navigate to Pages in the sidebar');
  console.log('3. Click "Create a project"');
  console.log('4. Connect to Git and select your repository');
  console.log('5. Use these build settings:');
  console.log('   - Framework preset: Next.js');
  console.log('   - Build command: npm run build');
  console.log('   - Build output directory: .next');
  console.log('   - Root directory: (leave empty)');
  console.log('\n🔗 Your repository should be available at your GitHub profile!');
}

pushToMain();