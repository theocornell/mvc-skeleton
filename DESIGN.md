# Design

## Overview

MVC Skeleton to use for future projects.

## What each layer owns

- PubSub: Subscribing, Unsubscribing, and Publishing.
- Model: Keeps track of count; add, reset. Never touches the DOM.
- View: Renders page and holds event listeners. Never stores App state, never decides anything.
- Controller: Connects model and view. Never contains logic, only connects.

## Data flow

When +1 is clicked, the View's click listener runs the handler the Controller gave it at startup, which calls model.increment(). The Model updates its count and publishes a "change" event. The Controller subscribed to that event at startup, so its handler receives the new count and calls view.render(count), which updates the display. The Model never references the View, and the View never references the Model.

## Decisions and trade-offs

- Pubsub is a separate class so there are multiple models.
- Controller receives model and view instead of creating them to allow for customization during testing and production without modifying the controller.
- Use textContent instead of InnerHTML in view to avoid HTML injections.

## Testing

Tested Model and Pubsub functionality. To test, run npm test in terminal. View was purposely kept thin so there is essentially nothing to test.
