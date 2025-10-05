"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AddchartIcon from "@mui/icons-material/Addchart";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import SearchIcon from "@mui/icons-material/Search";
import SettingsIcon from "@mui/icons-material/Settings";
import SignalWifiStatusbarNullIcon from "@mui/icons-material/SignalWifiStatusbarNull";
import StarIcon from "@mui/icons-material/Star";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import Drawer from "@mui/material/Drawer";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import "../../styles/globals.scss";

export default function Sidebar() {
    const pathName = usePathname();
    const [isMobile, setIsMobile] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handleClose = () => setAnchorEl(null);
    const handleDrawerOpen = () => setDrawerOpen(true);
    const handleDrawerClose = () => setDrawerOpen(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 500);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    return (
        <>
            {isMobile && !drawerOpen && (
                <div className="hamburger" onClick={handleDrawerOpen}>
                    <MenuIcon />
                </div>
            )}

            {/* 🔹 Desktop Sidebar */}
            {!isMobile && (
                <div className="sidebar">
                    <div className="sidebar-links">
                        <div
                            className="icons"
                            onClick={(e) => setAnchorEl(e.currentTarget)}
                        >
                            <PersonOutlineIcon sx={{ fontSize: "1.8rem", color: "white" }} />
                        </div>

                        <Link href="/">
                            <div className={pathName === "/" ? "active" : ""}>
                                <TaskAltIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>

                        <Link href="/calendar">
                            <div className={pathName === "/calendar" ? "active" : ""}>
                                <CalendarTodayIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>

                        <Link href="/time">
                            <div className={pathName === "/time" ? "active" : ""}>
                                <AccessTimeIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>

                        <Link href="/hourglass">
                            <div className={pathName === "/hourglass" ? "active" : ""}>
                                <HourglassEmptyIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>

                        <div className="icons">
                            <SearchIcon sx={{ fontSize: "1.8rem", color: "white" }} />
                        </div>
                    </div>

                    <div className="sidebar-more">
                        <SignalWifiStatusbarNullIcon className="icons" />
                        <NotificationsIcon className="icons" />
                        <QuestionMarkIcon className="icons" />
                    </div>
                </div>
            )}


            {/* 🔹 Drawer (Mobil üçün) */}
            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={handleDrawerClose}
                // hideBackdrop // MUI overlayini söndürür
                PaperProps={{
                    className: `overlay ${drawerOpen ? "show" : ""}`, // sənin className indi işləyir
                    sx: {
                        backgroundColor: "rgba(17, 24, 39, 0.95)", // MUI-nin background rəngini sil
                        boxShadow: "none", // MUI-nin shadow-nu sil
                        width: "auto", // istəsən sabit ölçü ver
                    },
                }}
            >
                <div className="overlay-content" onClick={handleDrawerClose}>
                    <div className="overlay-links">

                        <div
                            className="profile-icon"
                            onClick={(e) => {
                                e.stopPropagation();
                                setAnchorEl(e.currentTarget);
                            }}
                        >
                            <PersonOutlineIcon sx={{ fontSize: "1.8rem", color: "white" }} />
                        </div>

                        <Link href="/" onClick={handleDrawerClose}>
                            <div>
                                <TaskAltIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>
                        <Link href="/calendar" onClick={handleDrawerClose}>
                            <div>
                                <CalendarTodayIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>
                        <Link href="/calendar" onClick={handleDrawerClose}>
                            <div>
                                <AccessTimeIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>
                        <Link href="/calendar" onClick={handleDrawerClose}>
                            <div>
                                <HourglassEmptyIcon sx={{ fontSize: "1.8rem" }} />
                            </div>
                        </Link>
                        <div onClick={handleDrawerClose}>
                            <SearchIcon sx={{ fontSize: "1.8rem", color: "white" }} />
                        </div>
                    </div>


                    {/* Alt ikonlar */}
                    <div
                        className="sidebar-more"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDrawerClose();
                        }}
                        style={{ marginTop: "2rem" }}
                    >
                        <SignalWifiStatusbarNullIcon className="icons" />
                        <NotificationsIcon className="icons" />
                        <QuestionMarkIcon className="icons" />
                    </div>
                </div>
            </Drawer>

            {/* 🔹 Profile menyusu */}
            <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                className="menu"
            >
                <MenuItem className="menu-items" onClick={handleClose}>
                    <SettingsIcon className="icons" />
                    <span className="menu-text">Settings</span>
                </MenuItem>
                <MenuItem className="menu-items" onClick={handleClose}>
                    <AddchartIcon className="icons" />
                    <span className="menu-text">Statistics</span>
                </MenuItem>
                <MenuItem className="menu-items" onClick={handleClose}>
                    <StarIcon className="icons" />
                    <span className="menu-text">Premium</span>
                </MenuItem>
                <MenuItem className="menu-items" onClick={handleClose}>
                    <LogoutIcon className="icons" sx={{ paddingLeft: "3px" }} />
                    <span className="menu-text">Log Out</span>
                </MenuItem>
            </Menu>
        </>
    );
}
