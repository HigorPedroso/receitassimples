'use client';

import React from 'react';
import { useRouter } from 'next/router';
import { recipes } from '../../../src/recipes';

const WebStoryPage = () => {
  const router = useRouter();
  const { slug } = router.query;
  const recipe = recipes.find((r) => r.slug === slug);

  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  return (
    <html lang="pt-BR" amp="">
      <head>
        <meta charSet="utf-8" />
        <title>{recipe.title} - Web Story</title>
        <link rel="canonical" href={`/stories/${slug}`} />
        <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1" />
        <script async src="https://cdn.ampproject.org/v0.js"></script>
        <script
          async
          custom-element="amp-story"
          src="https://cdn.ampproject.org/v0/amp-story-1.0.js"
        ></script>
        <style {...{ 'amp-boilerplate': '' }}>
          {`body {
            -webkit-animation: -amp-start 8s steps(1,end) 0s 1 normal both;
            -moz-animation: -amp-start 8s steps(1,end) 0s 1 normal both;
            -ms-animation: -amp-start 8s steps(1,end) 0s 1 normal both;
            animation: -amp-start 8s steps(1,end) 0s 1 normal both;
          }

          @-webkit-keyframes -amp-start {
            from {
              visibility: hidden;
            }
            to {
              visibility: visible;
            }
          }

          @-moz-keyframes -amp-start {
            from {
              visibility: hidden;
            }
            to {
              visibility: visible;
            }
          }

          @-ms-keyframes -amp-start {
            from {
              visibility: hidden;
            }
            to {
              visibility: visible;
            }
          }

          @keyframes -amp-start {
            from {
              visibility: hidden;
            }
            to {
              visibility: visible;
            }
          }`}
        </style>
        <noscript>
          <style {...{ 'amp-boilerplate': '' }}>
            {`body {
              -webkit-animation: none;
              -moz-animation: none;
              -ms-animation: none;
              animation: none;
            }`}
          </style>
        </noscript>
        <style {...{ 'amp-custom': '' }}>
          {`
            amp-story {
              font-family: 'Arial, sans-serif';
              color: white;
            }
            h1 {
              font-size: 2em;
              padding: 20px;
            }
            p {
              font-size: 1.2em;
              padding: 0 20px;
            }
          `}
        </style>
      </head>
      <body>
        <amp-story
          standalone=""
          title={recipe.title}
          publisher="Receitas Simples"
          publisher-logo-src="https://seusite.com/logo.png"
          poster-portrait-src={recipe.image}
        >
          {recipe.pages.map((page, index) => (
            <amp-story-page key={index} id={`page${index + 1}`}>
              <amp-story-grid-layer template="fill">
                <amp-img
                  src={page.image}
                  width="720"
                  height="1280"
                  layout="responsive"
                  alt={page.alt}
                ></amp-img>
              </amp-story-grid-layer>
              <amp-story-grid-layer template="vertical">
                <h1>{page.title}</h1>
                <p>{page.content}</p>
              </amp-story-grid-layer>
            </amp-story-page>
          ))}
        </amp-story>
      </body>
    </html>
  );
};

export default WebStoryPage;