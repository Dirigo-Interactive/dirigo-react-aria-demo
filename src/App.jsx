import { useState } from "react";
import DemoBar from "./DemoBar.jsx";
import {
  Button,
  Cell,
  Checkbox,
  CheckboxGroup,
  Column,
  ComboBox,
  Dialog,
  DialogTrigger,
  FieldError,
  Group,
  Heading,
  Input,
  Label,
  Link,
  ListBox,
  ListBoxItem,
  Menu,
  MenuItem,
  MenuTrigger,
  Meter,
  Modal,
  ModalOverlay,
  NumberField,
  Popover,
  ProgressBar,
  Radio,
  RadioGroup,
  Row,
  SearchField,
  Select,
  SelectValue,
  Separator,
  Switch,
  Tab,
  Table,
  TableBody,
  TableHeader,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  TextField,
  ToggleButton,
  Tooltip,
  TooltipTrigger,
} from "react-aria-components";

/* ---------- Small wrappers that add the inner markup the Dirigo CSS expects ---------- */

function DiCheckbox({ children, ...props }) {
  return (
    <Checkbox {...props}>
      {({ isIndeterminate }) => (
        <>
          <div className="checkbox" aria-hidden="true">
            <svg viewBox="0 0 18 18">
              {isIndeterminate ? <rect x="1" y="7.5" width="16" height="3" /> : <polyline points="1 9 7 14 15 4" />}
            </svg>
          </div>
          {children}
        </>
      )}
    </Checkbox>
  );
}

function DiSwitch({ children, ...props }) {
  return (
    <Switch {...props}>
      <div className="indicator" />
      {children}
    </Switch>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="demo-section">
      <h2 id={`${id}-h`}>{title}</h2>
      {intro && <p className="demo-intro">{intro}</p>}
      {children}
    </section>
  );
}

const TAG_TYPES = ["Heading 1", "Heading 2", "Paragraph", "Figure", "Table", "List", "Link", "Artifact"];
const FILES = [
  { id: 1, name: "minutes-2026-11.pdf", pages: 12, status: ["success", "Passes"] },
  { id: 2, name: "budget-fy27.pdf", pages: 48, status: ["warning", "Needs review"] },
  { id: 3, name: "zoning-map.pdf", pages: 3, status: ["danger", "Untagged"] },
  { id: 4, name: "agenda-2026-12-01.pdf", pages: 4, status: ["success", "Passes"] },
];
const SEMANTIC = [
  ["bg-canvas", "Canvas"], ["bg-subtle", "Subtle background"], ["bg-sunken", "Sunken background"], ["bg-inverse", "Inverse background"],
  ["text-default", "Text"], ["text-muted", "Muted text"], ["text-link", "Link"], ["border-default", "Control border"],
  ["accent-default", "Accent"], ["accent-subtle", "Accent subtle"], ["focus-ring", "Focus ring"], ["highlight-default", "Gold highlight"],
  ["success-fg", "Success"], ["warning-fg", "Warning"], ["danger-fg", "Danger"], ["info-fg", "Info"],
];

/* ---------- App ---------- */

export default function App() {
  const [compact, setCompact] = useState(false);

  return (
    <>
      <a className="di-skip-link" href="#main">Skip to main content</a>
      <DemoBar current="components" />
      <header className="demo-header">
        <div className="demo-wrap demo-header-row">
          <div>
            <p className="demo-eyebrow">Dirigo Interactive</p>
            <h1>React Aria components with Dirigo tokens</h1>
          </div>
          <div className="demo-controls">
            <DiSwitch isSelected={compact} onChange={setCompact}>Compact density</DiSwitch>
          </div>
        </div>
        <hr className="di-rule" />
      </header>

      <div className="demo-wrap demo-layout">
        <nav aria-label="Sections" className="demo-toc">
          <ul>
            <li><a href="#buttons">Buttons and links</a></li>
            <li><a href="#fields">Text fields</a></li>
            <li><a href="#pickers">Select and combo box</a></li>
            <li><a href="#choices">Checkboxes, radios, switches</a></li>
            <li><a href="#overlays">Menus, dialogs, tooltips</a></li>
            <li><a href="#tabs">Tabs</a></li>
            <li><a href="#table">Table</a></li>
            <li><a href="#progress">Progress and meters</a></li>
            <li><a href="#status">Notices and badges</a></li>
            <li><a href="#page-overlays">pdffer page overlays</a></li>
            <li><a href="#tokens">Color tokens</a></li>
          </ul>
        </nav>

        <main id="main" data-density={compact ? "compact" : undefined}>
          <Section id="buttons" title="Buttons and links" intro="Variants are set with data-variant. Every control shows a visible focus ring from the keyboard.">
            <div className="demo-row">
              <Button data-variant="primary">Run check</Button>
              <Button>Export PDF</Button>
              <Button data-variant="quiet">Cancel</Button>
              <Button data-variant="danger">Delete page</Button>
              <Button isDisabled>Disabled</Button>
            </div>
            <div className="demo-row">
              <ToggleButton defaultSelected>Show tags</ToggleButton>
              <ToggleButton>Show reading order</ToggleButton>
              <TooltipTrigger>
                <Button data-variant="quiet" aria-label="Zoom in">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4M11 8v6M8 11h6" /></svg>
                </Button>
                <Tooltip>Zoom in</Tooltip>
              </TooltipTrigger>
            </div>
            <p>
              Body text with a <Link href="#buttons">React Aria link</Link> and a <a href="#buttons">plain link</a>. Both are underlined, so color is not the only cue.
            </p>
          </Section>

          <Section id="fields" title="Text fields" intro="Labels, descriptions and errors are wired up by React Aria. The error state uses a thicker border and an icon, not color alone.">
            <div className="demo-grid">
              <TextField isRequired defaultValue="Town Meeting Minutes">
                <Label>Document title</Label>
                <Input />
                <Text slot="description">Shown as the PDF title in assistive technology.</Text>
                <FieldError />
              </TextField>
              <TextField isInvalid defaultValue="english">
                <Label>Document language</Label>
                <Input />
                <FieldError>Use a language code, like en-US.</FieldError>
              </TextField>
              <TextField>
                <Label>Alt text</Label>
                <TextArea defaultValue="Aerial photo of Main Street looking north, showing the town hall." />
                <Text slot="description">Describe what the image shows and why it is there.</Text>
              </TextField>
              <NumberField defaultValue={3} minValue={1} maxValue={12}>
                <Label>Go to page</Label>
                <Group>
                  <Button slot="decrement" aria-label="Previous page">−</Button>
                  <Input />
                  <Button slot="increment" aria-label="Next page">+</Button>
                </Group>
              </NumberField>
              <SearchField>
                <Label>Search this document</Label>
                <Input placeholder="budget" />
                <Button aria-label="Clear search">✕</Button>
              </SearchField>
              <TextField isDisabled defaultValue="12">
                <Label>Page count</Label>
                <Input />
                <Text slot="description">Read from the file.</Text>
              </TextField>
            </div>
          </Section>

          <Section id="pickers" title="Select and combo box">
            <div className="demo-grid">
              <Select defaultSelectedKey="Figure">
                <Label>Tag type</Label>
                <Button><SelectValue /><Chevron /></Button>
                <Popover>
                  <ListBox>
                    {TAG_TYPES.map((t) => <ListBoxItem key={t} id={t}>{t}</ListBoxItem>)}
                  </ListBox>
                </Popover>
              </Select>
              <ComboBox>
                <Label>Reading order role</Label>
                <div>
                  <Input />
                  <Button aria-label="Show options"><Chevron /></Button>
                </div>
                <Popover>
                  <ListBox>
                    {TAG_TYPES.map((t) => <ListBoxItem key={t} id={t}>{t}</ListBoxItem>)}
                  </ListBox>
                </Popover>
              </ComboBox>
            </div>
          </Section>

          <Section id="choices" title="Checkboxes, radios and switches">
            <div className="demo-grid">
              <CheckboxGroup defaultValue={["tagged", "lang"]}>
                <Label>Run these checks</Label>
                <div>
                  <DiCheckbox value="tagged">Tagged PDF</DiCheckbox>
                  <DiCheckbox value="lang">Document language</DiCheckbox>
                  <DiCheckbox value="alt">Alt text</DiCheckbox>
                  <DiCheckbox value="tables" isDisabled>Table headers</DiCheckbox>
                </div>
              </CheckboxGroup>
              <div>
                <DiCheckbox isIndeterminate>Select all pages</DiCheckbox>
                <DiCheckbox isInvalid>I confirm the alt text is accurate</DiCheckbox>
              </div>
              <RadioGroup defaultValue="auto">
                <Label>Reading order</Label>
                <div>
                  <Radio value="auto">Detect automatically</Radio>
                  <Radio value="manual">Set manually</Radio>
                  <Radio value="struct" isDisabled>Use structure tree</Radio>
                </div>
              </RadioGroup>
              <div className="demo-stack">
                <DiSwitch defaultSelected>Auto-save</DiSwitch>
                <DiSwitch>Show artifacts</DiSwitch>
                <DiSwitch isDisabled>Sync to cloud</DiSwitch>
              </div>
            </div>
          </Section>

          <Section id="overlays" title="Menus, dialogs and tooltips" intro="Open these with the keyboard too: Enter or Space opens, arrows move, Escape closes and returns focus.">
            <div className="demo-row">
              <MenuTrigger>
                <Button>Page actions <Chevron /></Button>
                <Popover>
                  <Menu>
                    <MenuItem>Auto-tag this page</MenuItem>
                    <MenuItem>Mark as artifact</MenuItem>
                    <MenuItem>Copy tags to all pages</MenuItem>
                    <Separator />
                    <MenuItem data-variant="danger">Remove all tags</MenuItem>
                  </Menu>
                </Popover>
              </MenuTrigger>

              <DialogTrigger>
                <Button data-variant="danger">Delete page</Button>
                <ModalOverlay isDismissable>
                  <Modal>
                    <Dialog role="alertdialog">
                      {({ close }) => (
                        <>
                          <Heading slot="title">Delete page 3?</Heading>
                          <p>The page and its 5 tags will be removed. You can undo this until you close the file.</p>
                          <div className="di-dialog-actions">
                            <Button onPress={close}>Cancel</Button>
                            <Button data-variant="danger" onPress={close}>Delete page</Button>
                          </div>
                        </>
                      )}
                    </Dialog>
                  </Modal>
                </ModalOverlay>
              </DialogTrigger>

              <TooltipTrigger>
                <Button>Hover or focus me</Button>
                <Tooltip>Tooltips use the inverse colors.</Tooltip>
              </TooltipTrigger>
            </div>
          </Section>

          <Section id="tabs" title="Tabs">
            <Tabs>
              <TabList aria-label="Tag panel">
                <Tab id="tags">Tags</Tab>
                <Tab id="order">Order</Tab>
                <Tab id="meta">Metadata</Tab>
                <Tab id="history" isDisabled>History</Tab>
              </TabList>
              <TabPanel id="tags">Five tags on page 3: heading, figure, paragraph, table and one artifact.</TabPanel>
              <TabPanel id="order">Reading order follows the tag order. Drag tags to change it.</TabPanel>
              <TabPanel id="meta">Title, language and author are set in the document properties.</TabPanel>
            </Tabs>
          </Section>

          <Section id="table" title="Table" intro="Rows are selectable. Selected rows get an edge bar as well as a tint.">
            <div className="demo-scroll">
              <Table aria-label="Files in this project" selectionMode="multiple" defaultSelectedKeys={[2]}>
                <TableHeader>
                  <Column><DiCheckbox slot="selection" /></Column>
                  <Column isRowHeader>File</Column>
                  <Column>Pages</Column>
                  <Column>Status</Column>
                </TableHeader>
                <TableBody items={FILES}>
                  {(f) => (
                    <Row id={f.id}>
                      <Cell><DiCheckbox slot="selection" /></Cell>
                      <Cell>{f.name}</Cell>
                      <Cell>{f.pages}</Cell>
                      <Cell><span className="di-badge" data-tone={f.status[0]}>{f.status[1]}</span></Cell>
                    </Row>
                  )}
                </TableBody>
              </Table>
            </div>
          </Section>

          <Section id="progress" title="Progress and meters">
            <div className="demo-grid">
              <ProgressBar value={64}>
                {({ percentage, valueText }) => (
                  <>
                    <Label>Auto-tagging</Label>
                    <span>{valueText}</span>
                    <div className="bar"><div className="fill" style={{ width: `${percentage}%` }} /></div>
                  </>
                )}
              </ProgressBar>
              <Meter value={38}>
                {({ percentage, valueText }) => (
                  <>
                    <Label>Pages checked</Label>
                    <span>{valueText}</span>
                    <div className="bar"><div className="fill" style={{ width: `${percentage}%` }} /></div>
                  </>
                )}
              </Meter>
            </div>
          </Section>

          <Section id="status" title="Notices and badges" intro="Each notice starts with a word, so the tone is not carried by color alone.">
            <div className="demo-stack">
              <div className="di-notice" data-tone="success"><strong>Saved.</strong> All 14 tags written to the file.</div>
              <div className="di-notice" data-tone="warning"><strong>Warning:</strong> 2 images have no alt text.</div>
              <div className="di-notice" data-tone="danger"><strong>Error:</strong> The file is password protected.</div>
              <div className="di-notice"><strong>Note:</strong> Reading order was detected automatically.</div>
            </div>
            <div className="demo-row">
              <span className="di-badge" data-tone="success">Passes</span>
              <span className="di-badge" data-tone="warning">Needs review</span>
              <span className="di-badge" data-tone="danger">Untagged</span>
              <span className="di-badge">Info</span>
            </div>
          </Section>

          <Section id="page-overlays" title="pdffer page overlays" intro="Tag boxes drawn over a sample page. Each category has its own line style and a label; strokes sit between a light and a dark halo so they show on any content. Tab to the Artifact box to see the two-tone focus ring.">
            <div className="demo-page di-page" role="group" aria-label="Sample PDF page with tag overlays">
              <div className="pg-title">Town Meeting Minutes</div>
              <div className="pg-photo" />
              <p className="pg-text">
                The board voted to adopt the <span className="di-search-hit">budget</span> as amended. Discussion of the capital{" "}
                <span className="di-search-hit" data-current="">budget</span> moved to the May session.
              </p>
              <div className="pg-table" />
              <div className="pg-foot">Page 3 of 12</div>
              <div className="di-overlay" data-category="blue" style={{ left: 22, top: 20, width: 260, height: 38 }}>
                <span className="di-overlay-label">H1</span><span className="di-overlay-order">1</span>
              </div>
              <div className="di-overlay" data-category="purple" data-selected="" style={{ left: 22, top: 84, width: 316, height: 116 }}>
                <span className="di-overlay-label">Figure: aerial photo</span><span className="di-overlay-order">2</span>
              </div>
              <div className="di-overlay" data-category="gray" style={{ left: 22, top: 220, width: 316, height: 62 }}>
                <span className="di-overlay-label">P</span><span className="di-overlay-order">3</span>
              </div>
              <div className="di-overlay" data-category="teal" style={{ left: 22, top: 304, width: 316, height: 70 }}>
                <span className="di-overlay-label">Table</span><span className="di-overlay-order">4</span>
              </div>
              <div className="di-overlay" data-category="red" tabIndex={0} aria-label="Artifact: page footer" style={{ left: 22, top: 392, width: 110, height: 24 }}>
                <span className="di-overlay-label">Artifact</span>
              </div>
            </div>
            <ul className="demo-legend">
              {[["blue", "Heading", "solid"], ["gray", "Paragraph", "double"], ["purple", "Figure", "dashed"], ["teal", "Table", "dotted"], ["green", "List", "double"], ["orange", "Link", "dotted"], ["yellow", "Form field", "solid"], ["red", "Artifact or error", "dashed"]].map(([c, label, line]) => (
                <li key={c}>
                  <span className="di-overlay" data-category={c} aria-hidden="true" />
                  {label} <span className="demo-muted">({c}, {line} line)</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="tokens" title="Color tokens" intro="Semantic tokens change with the theme. Switch themes above to see them update.">
            <ul className="demo-swatches">
              {SEMANTIC.map(([name, label]) => (
                <li key={name}>
                  <span className="demo-chip" style={{ background: `var(--di-color-${name})` }} aria-hidden="true" />
                  <span><strong>{label}</strong><br /><code>--di-color-{name}</code></span>
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </div>

      <footer className="demo-footer">
        <div className="demo-wrap">
          Built with <a href="https://react-spectrum.adobe.com/react-aria/">React Aria Components</a> and the dirigo-tokens package.
        </div>
      </footer>
    </>
  );
}
