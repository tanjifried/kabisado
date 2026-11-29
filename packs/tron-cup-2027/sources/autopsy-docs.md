# Autopsy user documentation

- Source: https://sleuthkit.org/autopsy/docs/user-docs/4.21.0/cases_page.html
- Source: https://sleuthkit.org/autopsy/docs/user-docs/4.21.0/ds_page.html
- Source: https://sleuthkit.org/autopsy/docs/user-docs/4.21.0/ingest_page.html
- Source: https://sleuthkit.org/autopsy/docs/user-docs/4.21.0/timeline_page.html
- Source: https://sleuthkit.org/autopsy/docs/user-docs/4.21.0/file_type_identification_page.html
- Accessed: 2026-11-30
- Licence or terms: CC BY-SA 3.0 US (per the page footer link to creativecommons.org/licenses/by-sa/3.0/us/)


## Cases / Overview

Autopsy User Documentation: Cases

Autopsy User Documentation
  4.21.0

Graphical digital forensics platform for The Sleuth Kit and other tools.

- Main Page

- Related Pages

- Autopsy User's Guide

Cases

## Cases / Table of Contents

- Creating a Case

- Opening a Case

- Viewing Case Details and the Data Source Summary

You need to create a case before you can analyze data in Autopsy. A case can contain one or more data sources (disk images, disk devices, logical files). The data sources can be from multiple drives in a single computer or from multiple computers. It's up to you.

Each case has its own directory that is named based on the case name. The directory will contain configuration files, a database, reports, and other files that modules generates. The main Autopsy case configuration file has an ".aut" extension.

Creating a Case

There are several ways to create a new case:

- The opening splash screen has a button to create a new case.

- The "Case", "Create New Case" menu item

The New Case wizard dialog will open and you will need to enter the case name and base directory. A directory for the case will be created inside of the "base directory". If the directory already exists, you will need to either delete the existing directory or choose a different combination of names.

NOTE: You will only have the option of making a multi-user case if you have configured Autopsy with multi-user settings. See Setting Up Multi-user Cluster for installation instructions and Creating Multi-user cases for details on creating multi-user cases.

You will also be prompted for optional information as shown below:

All fields on this panel are optional. Additionally, the Organization section will only be active if the central repository is enabled.

After you create the case, you will be prompted to add a data source, as described in Adding a Data Source.

Opening a Case

To open a case, either:

- Choose "Open Case" or "Open Recent Case" from the opening splash screen.

- Choose the "Case", "Open Case" menu item or "Case", "Open Recent Case"

"Open Recent Case" will always bring up a screen allowing you to select one of the recently opened cases. "Open Case" will do one of two things;

- If multi-user cases are not enabled, it will bring up a file chooser that can be used to browse to the ".aut" file in the case directory of the desired case

- If multi-user cases are enabled, it will bring up the multi-user case selection screen. This uses the coordination services to find a list of multi-user cases. If needed, the "Open Single-User Case" button can be used to bring up the normal file chooser. The multi-user case selection screen has a UI Quick Search feature which can be used to quickly find a case in the table. The following shows the multi-user case selection screen:

Viewing Case Details and the Data Source Summary

You can view the case properties by going to the "Case" menu and clicking "Case Details".

Most of the case properties can be edited through the "Edit Details" button.

You can view the data source summary by going to the "Case" menu and clicking "Data Source Summary" or by selecting the data source in the Tree Viewer and then the "Summary" tab. More information can be found on the Data Source Summary page.

Copyright © 2012-2024 Sleuth Kit Labs. Generated on Mon Mar 17 2025

This work is licensed under a
Creative Commons Attribution-Share Alike 3.0 United States License.

## Data Sources / Overview

Autopsy User Documentation: Data Sources

Autopsy User Documentation
  4.21.0

Graphical digital forensics platform for The Sleuth Kit and other tools.

- Main Page

- Related Pages

- Autopsy User's Guide

Data Sources

## Data Sources / Table of Contents

- Adding a Data Source

- Adding a Disk Image

- Adding a Local Disk

- Adding a Logical File

- Adding an Unallocated Space Image File

- Adding an Autopsy Logical Imager Result

- Adding XRY Text Export Data

- Deleting Data Sources

A data source is the thing you want to analyze. It can be a disk image, some logical files, a local disk, etc. You must open a case prior to adding a data source to Autopsy.

Autopsy supports multiple types of data sources:

- Disk Image or VM File: A file (or set of files) that is a byte-for-byte copy of a hard drive or media card, or a virtual machine image. (see Adding a Disk Image)

- Local Disk: Local storage device (local drive, USB-attached drive, etc.). (see Adding a Local Disk)

- Logical Files: Local files or folders. (see Adding a Logical File)

- Unallocated Space Image Files: Any type of file that does not contain a file system but you want to run through ingest (see Adding an Unallocated Space Image File)

- Autopsy Logical Imager Results: The results from running the logical imager. (see Adding an Autopsy Logical Imager Result)

- XRY Text Export: The results from exporting text files from XRY. (see Adding XRY Text Export Data)

Adding a Data Source

You can add a data source in several ways:

- After you create a case, it automatically prompts you to add a data source.

- There is a toolbar item to add a Data Source when a case is open.

- The "Case", "Add Data Source" menu item when a case is open.

The data source must remain accessible for the duration of the analysis because the case contains a reference to the data source. It does not copy the data source into the case folder.

Regardless of the type of data source, there are some common steps in the process:

-

You will choose the host for the data source you are going to add. See the hosts page for more information about hosts.

There are three options:

-
Generate new host based on data source name - this will typically create a host with a name similar to your data source with the ID used in the database appended for uniqueness.

-
Specify new host name - this allows you to enter a host name.

-
Use existing host - this allows you to choose a host name already in use in the current case.

-

You will select the type of data source.

-

You will be prompted to specify the data source to add. This screen varies based on the data source type. Details on adding each type of data source are provided below.

NOTE: If you are adding a data source to a multi-user case, ensure that all Autopsy clients will have access to the data source at the same path. We recommend using UNC paths to ensure this consistent mapping.

-

Next you will be prompted with a list of ingest modules to enable. If one or more ingest profiles have been saved, there will be a screen before this asking whether to use one of the saved profiles or do a custom setup. See Ingest Modules for more information on setting up ingest profiles.

-

You will need to wait while Autopsy performs a basic examination of the data source and populates an embedded database with an entry for each file in the data source.

-
After the basic examination of the data source is complete, the ingest modules will likely still be running but you can start browsing through the files in your data source.

Data sources can be removed from cases created with Autopsy 4.14.0 and later. See the section below.

Adding a Disk Image

Autopsy supports disk images in the following formats:

- Raw Single (*.img, *.dd, *.raw, *.bin)

- Raw Split (*.001, *.aa)

- EnCase (*.e01)

- Virtual Machine Disk (*.vmdk)

- Virtual Hard Disk (*.vhd, *.VHDX)

To add a disk image:

-
Choose "Disk Image or VM File" from the data source types.

-
Browse to the first file in the disk image. You need to specify only the first file and Autopsy will find the rest.

-
Choose to perform orphan file finding on FAT file systems. This can be a time intensive process because it will require that Autopsy look at each sector in the device.

-
Choose the timezone that the disk image came from. This is most important for when adding FAT file systems because it does not store timezone information and Autopsy will not know how to normalize to UTC.

-
Optionally choose the sector size. The Auto Detect mode will work correctly on the majority of images, but if adding the data source fails you may want to try the other sector sizes.

-
Optionally choose the password for a Bitlocker encrypted image. A check will be performed if the image requires a password that will need to be supplied.

-
Optionally enter one or more hashes for the image. These will be saved under the image metadata and can be verified using the Data Source Integrity Module.

Adding a Local Disk

Autopsy can analyze a local disk without needing to first make an image copy of it. This is most useful when analyzing a USB-attached device through a write blocker.

Note that if you are analyzing a local disk that is being updated, then Autopsy will not see files that are added after you add it as a data source.

You will need to be running Autopsy as an Administrator to view all devices.

There is an option to make a copy of the local disk as a VHD during analysis. This VHD can be loaded in Windows or analyzed through Autopsy. There is an additional option to update the image path in the case database to this newly created file. Enabling this option will allow you to browse the case data normally even after the local disk is removed. Note that at least one ingest module must successfully run in order to generate the complete image copy.

To add a local drive:

- Choose "Local Disk" from the data source types.

- Use the "Select Disk" button to open a dialog showing the local disks. This may take a minute to load. Then select the device from the list.

- Choose to perform orphan file finding. See comment in Adding a Disk Image about this setting.

- Choose whether to create a VHD copy of the local disk and whether to update the image path.

- Optionally choose the sector size. The Auto Detect mode will work correctly on the majority of images, but if adding the data source fails you may want to try the other sector sizes.

Adding a Logical File

You can add files or folders that are on your local computer (or on a shared drive) without putting them into a disk image. This is useful if you have only a collection of files that you want to analyze.

Some things to note when doing this:

- Autopsy by default ignores the time stamps on files that it adds this way because they could be the timestamps when they were copied onto your examination device.

- You do have the option to have time stamps added on files by checking the timestamps you want, these time stamps are taken from the examination device. Directories will not have time stamps.

- If you have a USB-attached device that you are analyzing and you choose to add the device's contents using this method, then note that it will not look at unallocated space or deleted files. Autopsy will only be able to see the allocated files. You should add the device as a "Logical Drive" to analyze the unallocated space.

- You can modify the name of the Logical File Set from the default LogicalFileSet# by clicking the "Change" button as shown in the screenshot below:

To add logical files:

- Choose "Logical Files" from the data source types.

- Leave the top combo box on "Local files and folders"

- Press the "Add" button and navigate to a folder or file to add. Choosing a folder will cause all of its contents (including sub-folders) to be added.

- Continue to press "Add" until all files and folders have been selected.

- If you want any of the files to be added with time stamps from the file system then check the box associated with the timestamp you would like associaed with the file.

- If a file or directory was mistakenly added then highlight it and press the "Delete" button to remove the item from the list of files/folders

All of the files that you added in the panel will be grouped together into a single data source, called "LogicalFileSet" in the main UI.

There is also limited support for logical evidence (L01) files. To add one as a data source, select "Logical evidence file (L01)" in the top combo box and then browse to your file.

Adding an Unallocated Space Image File

To add unallocated space image files:

- Choose "Unallocated Space Image File" from the data source types.

- Browse to the file.

- Choose whether to break the image up into chunks. Breaking the image up will give better performance since the chunks can be processed in parallel, but there is a chance that keywords or carved files that span chunk boundaries will be missed.

Adding an Autopsy Logical Imager Result

This option allows you to add the results of a logical imager collection. See the Logical Imager page for details.

Adding XRY Text Export Data

An XRY text export folder is expected to look similar to this:

To add exported text files:

- Choose "XRY Text Export" from the data source types.

- Browse to the folder containing the text files.

Deleting Data Sources

As of Autopsy 4.14.0, data sources can be removed from cases. Removing a data source will delete all files associate with the data source, as well as all results from running ingest modules, tags, and timeline data. Reports will not be deleted, as most are not associated with a specific data source. If a new data source was created while processing another (from the Virtual Machine Extractor Module for example), this new data source will also be deleted if its parent is deleted.

To delete a data source, right click it in either the Tree Viewer or the Result Viewer and select "Remove Data Source". If the case was originally created with a version of Autopsy earlier than 4.14.0 then this option will be disabled. After a confirmation dialog, the case will close and then reopen after the data source has been removed.

Copyright © 2012-2024 Sleuth Kit Labs. Generated on Mon Mar 17 2025

This work is licensed under a
Creative Commons Attribution-Share Alike 3.0 United States License.

## Ingest Modules / Overview

Autopsy User Documentation: Ingest Modules

Autopsy User Documentation
  4.21.0

Graphical digital forensics platform for The Sleuth Kit and other tools.

- Main Page

- Related Pages

- Autopsy User's Guide

- UI Layout

- Tree Viewer

Ingest Modules

## Ingest Modules / Table of Contents

- Multi-threaded and Priority

- Running Ingest Modules

- Configuring Ingest Modules

- Custom File Filters

- Using Ingest Profiles

- Notification of Ingest Already Run

- Viewing Ingest Module Results

- Viewing Ongoing Ingest Activity

Ingest modules analyze the data in a data source. They perform all of the analysis of the files and parse their contents. Examples include hash calculation and lookup, keyword searching, and web artifact extraction.

Immediately after you add a data source to a case (see Data Sources), you will be presented with a dialog to configure the ingest modules to run on it. Once configured, they will run in the background and provide you real-time results when they find relevant information.

This page covers the use of ingest modules. Specific pages will cover the configuration of specific modules. See Installing 3rd-Party Modules for details on installing 3rd-party ingest modules.

Multi-threaded and Priority

Ingest modules are configured to find user content quickly. The ingest modules are grouped into pipelines and each file goes down the pipeline, module by module. A pipeline may have modules in the following order:

Multiple pipelines may be running at the same time. By default, two pipelines are running, but you can add more depending on how many cores you have on your system. You can configure the number of pipelines to make in the "Tools", "Options", "General" area.

Autopsy prioritizes user content over other types of files and will send data from the "Documents and Settings" folder or "Users" folder into the pipelines before the "Windows" folder. It prioritizes each folder in the system to ensure that user content is analyzed before other content.

Running Ingest Modules

There are two ways to start ingest modules:

- Immediately after you add a data source

- By right-clicking on a data source from the tree in the main interface and choosing "Run Ingest Modules"

Once ingest is started, you can review the currently running ingest tasks in the task bar on the bottom-right corner of the main window. The ingest tasks can be cancelled by the user if so desired.

Note: sometimes the cancellation process may take several seconds or more to complete cleanly, depending on what the ingest module was currently doing.

Configuring Ingest Modules

You will be presented with an interface to configure the ingest modules. From here, you can choose which type of files to analyze and enable or disable each module. Some modules will have further configuration settings.

The selection box at the top controls which files the ingest modules will run on. The two built-in options are "All files, directories, and unallocated space" and "All Files and Directories." The Custom File Filters section describes how to create custom file filters. The chosen filter applies to all ingest modules.

There are two places to configure ingest modules. When you select the module name, you may have some "run time" options to configure in the panel to the right. These are generally settings that you may want to change from image to image.

There may also be an "Advanced" button that is enabled in the lower corner. Pressing this button allows you to change global settings that are not specific to a single image. This advanced configuration panel can often be found in the "Tools", "Options" menu too.

As an example, the hash lookup module will allow you to enable or disable hash sets in the "run time" options panel, but requires you to go to the "Advanced" dialog to add or remove hash sets from the Autopsy configuration.

Custom File Filters

The file filters panel can be opened from the ingest module selection panel or through the Ingest tab on the main options panel. File filters allow ingest modules to be run on only a subset of the files. In the example below, a filter has been set up to only run on files with a "png" extension.

Each filter contains one or more rules for selecting files based on a combination of file name, path, file size, and how recently the file was modified. A file will match a rule set based on these conventions:

-
If there are no rules in a rule set, no file will match the set.

-
If there are only rules that exclude files, as long as the file doesn’t match one of the exclusive rules, it is included in the set.

-
If both inclusive rules and exclusive rules are present, a file must match one of the inclusive rules and not match any of the exclusive rules to be included in the set.

-
If there are only inclusive rules, a file must match one of the rules to be included in the set.

Additionally, you can enter multiple comma-separated file extensions. All files will still be displayed in the tree view, but the ingest modules will only run on a subset. If we use the previous example and run the hash module, only files ending in .png will have their hash computed.

Using Ingest Profiles

Ingest profiles allow you to quickly choose a defined set of ingest modules to run. This can be useful if you run different sets of ingest modules (or different configurations of those ingest modules) on different types of data. Ingest profiles can be configured through the Ingest tab on the options panel.

Each profile can specify different per-run settings for each ingest module, and you can choose use either a predefined or custom file filter (see Custom File Filters).

If any custom profiles are present, there will be a new screen in the add data source wizard.

If you choose custom settings it will bring up the normal ingest module selection panel. If you choose a user-defined profile the ingest module screen will be skipped entirely and the ingest modules from that profile will be run on the data source. The profile selection panel will also appear when running ingest by right-clicking on a data source from the tree.

Notification of Ingest Already Run

If an ingest module has already been run for a particular data source, you will see a triangular yellow icon with an exclaimation point next to the module in the "Run Ingest Modules" dialog, as shown in the screenshot below.

 If an older version of an ingest module has been run for a particular data source, you will see a round blue icon with an "i" next to the module in the "Run Ingest Modules" dialog, as shown in the screenshot below.

Clicking "View Ingest History" will show you the ingest history in tabular form, allowing you to see which modules were run on which data sources and when, as shown in the screenshot below.

Viewing Ingest Module Results

Ingest modules run in the background. An ingest module can provide you results in a variety of ways, but we recommend specific methods:

- If they post results to the Blackboard, then you will find them in the "Results" area of the tree in the main interface.

- They can send a message to the Ingest Inbox so that you get a message each time something really important is found.

- If the module is a wrapper around another forensics tool, they may simply provide a link to the output of that tool, in which case you will see a new entry in the "Reports" area of the tree.

All of the official Autopsy modules send results to the blackboard, but if you install third-party apps, then they may choose any approach – including a pop-up window each time they find something.

Viewing Ongoing Ingest Activity

While Ingest is running, one can use the "Ingest Progress Snapshot" tool to see what activity is going on at the moment. Click on "Help", "Get Ingest Progress Snapshot" to view the dialog shown in the screenshot below.

 To refresh the view, use the "Refresh" button.

Copyright © 2012-2024 Sleuth Kit Labs. Generated on Mon Mar 17 2025

This work is licensed under a
Creative Commons Attribution-Share Alike 3.0 United States License.

## Timeline / Overview

Autopsy User Documentation: Timeline

Autopsy User Documentation
  4.21.0

Graphical digital forensics platform for The Sleuth Kit and other tools.

- Main Page

- Related Pages

- Autopsy User's Guide

- Quick Start Guide

Timeline

## Timeline / Table of Contents

- Overview

- Quick Start

- Basic Concepts

- Events

- Visualization Types

- Visualization settings

- Zooming

- History

- Timeline Interaction and Configuration Details

- Filters / Events

- Time Range Selection

- Histogram

- Time Zone

- Visualization Area: Counts View

- Visualization Area: Details View

- Visualization Area: List View

Overview

This document outlines the use of the Timeline feature of Autopsy. This feature was funded by DHS S&T to help provide free and open source digital forensics tools to law enforcement. The timeline feature can help answer questions such as these:

- When did major web activity occur on a system?

- When were external devices plugged into the system?

- When were pictures with EXIF information added?

- What websites were accessed that resulted in file system modifications immediately after?

Note that as of Autopsy 4.13, timeline events are now generated during ingest and stored in the case database instead of a separate database. For this reason, older cases will not longer work with timeline.

Quick Start

Use this section to learn the basics of timeline. More details on the display options can be found later in this document.

First you'll need to have a case open in Autopsy. To get the most out of timeline, you'll want to do the following during ingest:

- Enable the hash lookup module and use the NSRL to ignore known files

- Enable the recent activity module to generate web-related events and other miscellaneous event types

- Enable the Picture Analyzer Module to generate events on when images were

- Enable other ingest modules that apply to your data. If you have email data, ensure the email parser module is enabled. If you are analyzing mobile devices, ensure the Android analyzer module and any other relevant modules are enabled.

To open timeline, either use the "Timeline" button or navigate to "Tools" then "Timeline" in the menu. You can open timeline while an image is processing but the data will not be complete until it finishes. Timeline will start in counts view with a chart showing the number of events in each time period.

You can click on one of the segments of the graphs to see the list of events in the lower left. Clicking on a single event will display details in the lower right section.

You can change the view mode using the buttons in the upper middle area of the window. The second view mode, details view, shows information on events that happened in a specific time period. This mode is best used after filtering down to a small window of time.

The final view mode is the list view. This view shows every event in the order it occurred. This can be helpful to see which other events happened in the same time frame as an event of interest. As with the details mode, this mode is best used with filters to reduce the number events shown.

Basic Concepts

This section covers some basic concepts of the interface.

## Timeline / Events

The timeline tool is organized around events. An Event has a timestamp, a type, and a description. Note: all Events are discrete, but might be grouped together to form clusters with a duration in the Details View depending on the level of Description that is enabled in the UI.

The timeline collects data from multiple sources and organizes the events into the following taxonomy:

- File System

- Modified

- Access

- Created

- Changed

- Web Activity

- Web Downloads

- Web Cookies

- Web Bookmarks (creation)

- Web History

- Web Searches

- Web Form Auto Fill

- Web Form Address

- Miscellaneous

- Messages

- GPS Routes

- Location History

- Calls

- Email

- Recent Documents

- Installed Programs

- Exif metadata

- Devices Attached

- Log Entry

- Registry

## Timeline / Visualization Types

There are three different graph types that the Autopsy viewer provides. Each is better suited for a different type of question that the investigator is trying to answer. You can change between the three types in top part of the interface.

The Counts View shows a stacked bar chart. Use this type of graph to show how much activity occurred in a given time frame. It won’t show you specific events though. It can be helpful to determine when the computer was last used or how often it was used. When you open a timeline, it will open in this style of graph.

The Details View shows individual or groups of related events. Date/time is represented horizontally along the x-axis, but the vertical axis does not represent any specific units. You would use this interface to answer questions about what specific events happened in a given time frame or what events occurred before or after a given event. You would generally use this type of interface after using the Counts View to identify a period of time that you wanted details on. There can be a lot of details in this view and we have introduced zooming concepts, as described in the next section, to help with this.

The List View shows all events in the order they occurred. This can be useful for knowing what happened before and after a certain event. For example, if you have a web download, you can find out other files that were created before or after that. The list view can be over whelming because there can be thousands of events in any given time range. Use the filters described below to bring the number of events down to a relevant size.

The table on the bottom left hand side of the panel has a UI Quick Search feature which can be used to quickly find a node in the table.

## Timeline / Visualization settings

The toolbar above the visualization area shows settings specific to the active visualization. These settings affect the way events are displayed and/or the layout of the visualization.

## Timeline / Zooming

A common challenge with timeline analysis is information overload. To help with this, the Autopsy interface has three ways of zooming that will help you identify the correct data. These can be controlled from a single area in the upper left of the interface.

- Time Units: This level of zooming controls the temporal detail shown on the X-axis. It dictates if there will be markers at the scale of years or seconds. As you want more details about what happened in a given time range, you will zoom in more with this control.

- Event Type: This level of zooming controls what level of event type you see. As an example, there is a top-level type of “File System” event with sub-types for modified times, accessed times, and created times. If you want more details about a given type, then you will zoom in more with this control.

- Description Detail: This level of zooming is most unique to Autopsy and groups similar events together based on their description. As an example, it will group file system events together if they are in the same root folder when you are zoomed all of the way out. This allows you to generally see where there is activity without seeing each individual file.

For the quick start approach to things, you should keep this in mind: Double clicking on something will change only one of these levels of zooming. We have tried to choose what would be most intuitive for most use cases. If you want to choose a different zooming approach, use the sliders in the upper left or right click on the chart.

## Timeline / History

If at any time you want to back out to something you saw before, use the back and forward history buttons in the upper left , or the keyboard shortcut Alt + Left/Right.

Timeline Interaction and Configuration Details

## Timeline / Filters / Events

This area allows the user to apply filters to limit what events are shown in the visualization. When the Details View is active, a tab in this area also enables navigating the visualization by event descriptions ( see the Details View section for more on this)

When the Hide Known Files filter is active, files with known hashes will not be included in any way in the rest of the timeline tool (except for the Histogram which shows all events). In order for this filter to work, the Hash Lookup ingest module must have been run with a Known hash set enabled.

When the Text Filter is active, only events with descriptions containing the supplied string as a substring will be shown. Note: this filter users the full description in its search even if not displayed.

The Event Types filter allows the user to select which event types should be shown. Right clicking an event type brings up a context menu with options to select different sets of types.

The Event Type hierarchy displayed in the filter tab also functions as the legend for the visualizations. Events are color-coded to match their type, and have the corresponding icon displayed in several places.

## Timeline / Time Range Selection

The time range selection area provides several means of adjusting the displayed time range. Date/Time fields show the exact date and time of the start(left) and end(right) of the displayed range. The user can type directly into these fields or use a graphical date/time chooser to modify the start or end time. The minus and plus hour glass buttons(/) zoom the visible time range out and in a set percentage. The drop down menu to the right allows selecting a preset time range. These methods will adjust the visible time range around its center. The last method to adjust the visible time range is via the range slider. The user can position each end independently to adjust the start and end time respectively or drag the highlighted blue section to move the visible range without changing its length. In both visualizations, the user can also right-drag (starting in empty space) a time span, represented by a pale blue box, and then double click it to zoom the visible time range. Right clicking the blue time span box clears it.

## Timeline / Histogram

Behind the time range slider is a histogram of all events in the case. The histogram can help to put the main visualization in perspective by showing a high level summary of all events in the case, with a representation of the visible time range superimposed via the time range slider. The histogram divides the entire time span of all events in the case into equal intervals and shows the number of events in each interval via the height of the corresponding bar. The histogram should only be used for relative comparison and context and not for determining exact numbers or times of events. Note: This histogram is not affected by filters or zooming.

## Timeline / Time Zone

The user can choose between viewing events in their local time zone or in Universal Coordinated Time.

## Timeline / Visualization Area: Counts View

The Counts View shows a stacked bar chart with time periods along the x-axis and event counts along the y-axis. The height of each bar represents the number of events that occurred in that time period. The different colored segments represent different event types. Right clicking the bars brings up a context menu with selection and zooming actions.

The only setting specific to the Counts View is what kind of vertical scale to use: The linear scale is good for many use cases. When this scale is selected, the height of the bars represents the counts in a linear, one-to-one fashion, and the y-axis is labeled with values. When the range of values is very large, time periods with low counts may have a bar that is too small to see. To help the user detect this, the labels for date ranges with events are bold. To see bars that are too small, there are three options: adjust the window size so that the visualization area has more vertical space, adjust the time range shown so that time periods with larger bars are excluded, or adjust the scale setting to logarithmic.

The logarithmic scale represents the number of events in a non-linear way that compresses the difference between large and small numbers. Note that even with the logarithmic scale, an extremely large difference in counts may still produce bars too small to see. In this case the only option may be to filter events to reduce the difference in counts. NOTE: Because the logarithmic scale is applied to each event type separately, the meaning of the height of the combined bar is not intuitive, and to emphasize this, no labels are shown on the y-axis with the logarithmic scale. The logarithmic scale should be used to quickly compare the counts across time within a type, or across types for one time period, but not both. The actual counts (available in tooltips or the result viewer) should be used for absolute comparisons. Use the logarithmic scale with care.

## Timeline / Visualization Area: Details View

The Details View shows events clustered by their description. Date/time is represented horizontally along the x-axis, but the vertical axis does not represent anything and is only used as a space to layout overlapping events. Events with the same type and description that occur close together in time may be clustered together. The Time Unit, Event Type and Description Detail sliders control how events are clustered. When the Description Detail level is at full, it is likely that very few events will be clustered, resulting in an enormous amount of detail being displayed. This can cause significant UI lag, and so it is not recommended to use the full description unless the time range has been narrowed and/or filters applied to reduced the number of events shown. Projections of the selected clusters are displayed on the x-axis to help visualize the temporal relationships between them.

The Details View has four settings that affect the visible information and the layout of the event clusters. The four settings are independent and can be combined to achieve a variety of effects with different densities of information and layout patterns.

Band by Type: If Band by type is not selected, all the event clusters of different types will be intermixed, in a compact layout. If Band by Type is selected, each event type will have a horizontal band reserved for it and events of different types will not be intermixed. Band by Type is useful when the user wants to compare events of the same type primarily.

One event per Row: If one event per row is selected no event clusters will ever overlap vertically, this will make the visualization more like a Gantt chart but uses much more vertical space.

Truncate Descriptions: The user can select ‘truncate descriptions’ and choose a length (in pixels) to truncate the text label shown with each cluster. This is useful if the descriptions are long and preventing a compact layout.

Description Visibility: The user may choose a description visibility level of ‘show’, ‘counts only’, or ‘hide’. Show is the default. If Counts only is selected, only the count in parenthesis is shown, if hide is selected the entire text label is hidden. Counts only and hide are useful if the user wants to get a less cluttered view, focussed more on when event clusters occurred and their type, and is not interested in the descriptions.

Clicking the small green [+] button in a cluster will expand it with the next level of detail. The events in the cluster will be displayed clustered at a time scale appropriate for their extent and the detail level chosen. This can be repeated for the subclusters, to create a nested hierarchy of clusters. Clicking the red [-] button collapses a cluster to a lower level of detail. As with the global description level, care should be used when fully expanding large clusters, as this may cause an enormous amount of detail to be shown, slowing the tool down.

## Timeline / Visualization Area: List View

The List View shows all of the events in your selected time range. You can control this time range using the "Start" and "End" entries below the list, or by moving the endpoints of the blue line that is is displayed over the bar graph under the list. Selecting an event in the list will display its details in the bottom section of the screen.

Copyright © 2012-2024 Sleuth Kit Labs. Generated on Mon Mar 17 2025

This work is licensed under a
Creative Commons Attribution-Share Alike 3.0 United States License.

## File Types / Overview

Autopsy User Documentation: File Type Identification Module

Autopsy User Documentation
  4.21.0

Graphical digital forensics platform for The Sleuth Kit and other tools.

- Main Page

- Related Pages

- Autopsy User's Guide

- Quick Start Guide

File Type Identification Module

What Does It Do

The File Type ID module identifies files based on their internal signatures and does not rely on file extensions. Autopsy uses the Tika library to do its primary file ID detection and that can be customized with user-defined rules.

You should enable this module because many other modules depend on its results to determine if they should analyze a file. Some examples include:

- Extension Mismatch Detector Module

- Keyword Search Module

Configuration

You do not need to configure anything with this module unless you want to define your own types. To define your own types, go to "Tools", "Options", "File Type Id" panel.

From there, you can define rules based on the offset of the signature and if the signature is a byte sequence of an ASCII string.

Using the Module

## File Types / Ingest Settings

There are no run-time settings for this module when you run it on a data source. All user-defined and Tika rules are always applied.

## File Types / Seeing Results

The results can be seen in the views area of the tree, under Views->File Types->By MIME Type.

Note that only user-defined MIME types of the form (media type)/(media subtype) will be displayed in the tree.

To see the file type of an individual file, view the "Results" tab in the lower right when you navigate to the file. You should see a page in there that mentions the file type.

Copyright © 2012-2024 Sleuth Kit Labs. Generated on Mon Mar 17 2025

This work is licensed under a
Creative Commons Attribution-Share Alike 3.0 United States License.
