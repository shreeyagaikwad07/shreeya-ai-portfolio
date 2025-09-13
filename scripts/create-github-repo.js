#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
require('dotenv').config();

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO_NAME = process.env.REPO_NAME || 'shreeya-ai-portfolio';
const REPO_DESCRIPTION = process.env.REPO_DESCRIPTION || 'AI-powered portfolio website';
const REPO_PRIVATE = process.env.REPO_PRIVATE === 'true';

if (!GITHUB_TOKEN || GITHUB_TOKEN === 'your_github_token_here') {
  console.error('❌ Error: Please set your GITHUB_TOKEN in the .env file');
  console.log('📝 Get your token from: https://github.com/settings/tokens');
  console.log('🔑 Required permissions: repo (full control of private repositories)');
  process.exit(1);
}

async function createGitHubRepo() {
  try {
    console.log('🚀 Creating GitHub repository...');
    
    // Create JSON payload file for Windows compatibility
    const payload = {
      name: REPO_NAME,
      description: REPO_DESCRIPTION,
      private: REPO_PRIVATE
    };
    
    const tempFile = 'temp-repo-data.json';
    fs.writeFileSync(tempFile, JSON.stringify(payload));
    
    // Create repository using curl with JSON file
    const createRepoCommand = `curl -X POST -H "Authorization: token ${GITHUB_TOKEN}" -H "Accept: application/vnd.github.v3+json" -H "Content-Type: application/json" https://api.github.com/user/repos --data @${tempFile}`;

    console.log('📡 Making API request to GitHub...');
    const result = execSync(createRepoCommand, { encoding: 'utf8' });
    
    // Clean up temp file
    try {
      fs.unlinkSync(tempFile);
    } catch (e) {
      // Ignore cleanup errors
    }
    
    const repoData = JSON.parse(result);
    
    if (repoData.clone_url) {
      console.log('✅ Repository created successfully!');
      console.log(`📦 Repository: ${repoData.full_name}`);
      console.log(`🔗 URL: ${repoData.html_url}`);
      console.log(`📋 Clone URL: ${repoData.clone_url}`);
      
      // Initialize git repo if not already initialized
      try {
        execSync('git status', { stdio: 'ignore' });
        console.log('📁 Git repository already initialized');
      } catch (error) {
        console.log('📁 Initializing git repository...');
        execSync('git init');
      }
      
      // Add remote origin
      try {
        execSync(`git remote add origin ${repoData.clone_url}`, { stdio: 'ignore' });
        console.log('🔗 Remote origin added');
      } catch (error) {
        console.log('🔗 Remote origin already exists, updating...');
        execSync(`git remote set-url origin ${repoData.clone_url}`);
      }
      
      console.log('\n🎉 Next steps:');
      console.log('1. Run: npm run push-to-main');
      console.log('2. Set up Cloudflare Pages deployment');
      
    } else if (repoData.errors) {
      console.error('❌ Error creating repository:');
      repoData.errors.forEach(error => {
        console.error(`   - ${error.message}`);
      });
    } else {
      console.error('❌ Unexpected response:', repoData);
    }
    
  } catch (error) {
    console.error('❌ Error creating repository:', error.message);
    if (error.message.includes('already exists')) {
      console.log('📦 Repository might already exist. Checking...');
      try {
        const checkRepo = execSync(`curl -H "Authorization: token ${GITHUB_TOKEN}" https://api.github.com/repos/$(git config user.name)/${REPO_NAME}`, { encoding: 'utf8' });
        const existingRepo = JSON.parse(checkRepo);
        if (existingRepo.clone_url) {
          console.log(`✅ Found existing repository: ${existingRepo.html_url}`);
          console.log('🔗 Setting up remote...');
          try {
            execSync(`git remote add origin ${existingRepo.clone_url}`, { stdio: 'ignore' });
          } catch (e) {
            execSync(`git remote set-url origin ${existingRepo.clone_url}`);
          }
        }
      } catch (e) {
        console.error('❌ Could not verify existing repository');
      }
    }
  }
}

createGitHubRepo();