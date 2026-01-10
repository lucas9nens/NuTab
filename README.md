![Logo](images/nutab-128.png)
# NuTab
### Description

Replaces the default Chrome new tab page with a sleek, custom dashboard.

[![Chrome Web Store Version](https://img.shields.io/chrome-web-store/v/lhedgpghglikpfammoechiflpdpaehgk?color=blue)](https://chrome.google.com/webstore/detail/lhedgpghglikpfammoechiflpdpaehgk)
[![Chrome Web Store Rating](https://img.shields.io/chrome-web-store/rating/lhedgpghglikpfammoechiflpdpaehgk?color=green)](https://chrome.google.com/webstore/detail/lhedgpghglikpfammoechiflpdpaehgk)
[![Users](https://img.shields.io/chrome-web-store/users/lhedgpghglikpfammoechiflpdpaehgk?color=yellow)](https://chrome.google.com/webstore/detail/lhedgpghglikpfammoechiflpdpaehgk)

### Cloning the project

To download the repo,

1. Clone the repo with either HTTPS or SSH
```
git clone --recurse-submodules https://github.com/lucas9nens/NuTab.git
```
```
git clone --recurse-submodules git@github.com:lucas9nens/NuTab.git
```

### Local development

It is recommended to use the `Live Server` extension from VSCode for local hosting. Our current tech stack is simple so everything should be able to work with that right now. 

There is a current `v1.1.0` production build running on [GitHub pages](https://lucas9nens.github.io/NuTab/newtab.html). It is exactly the same as what you would see after installing the real extension.

**Note:** This project relies heavily on `local storage` so i'd recommend looking into that if you want to work with it. Make sure to not change any storage item ID's since it could mess with user data in the next update. Not a big deal if it happens though since the data is not precious but it just means the users have to reset whatever saved data was lost.

Here is an example of the program's local storage:

| Key             | Value |
|-----------------|-------|
| backgroundImage | `{"base64Data":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAgEASABIAAD/... (truncated)"}` |
| bookmarks       | `[{"name":"Canvas","url":"https://canvas.northwestern.edu/"},{"name":"Calendar","url":"https://calendar.google.com"},{"name":"Gmail","url":"https://mail.google.com"}]` |
| data            | `[]` |
| themeSettings   | `{"widgetRGB":"102, 102, 102","widgetAlpha":0.21,"fontColor":"#ffffff"}` |
| weeklyTracker   | `[{"date":"2026-01-10","done":false}]` |

---

### Misc. links

Want to mockup a design of a new feature? Visit the [Figma](https://www.figma.com/design/QOcptufjwgYqQGZwvkBZ3P/New-Tab-App?node-id=0-1&t=Df6IOAcCb8RKkwnY-1) doc. <br/>
A Google Team will review each update we make. There are [guidlines](https://developer.chrome.com/docs/webstore/program-policies/policies) as to what is allowed.
