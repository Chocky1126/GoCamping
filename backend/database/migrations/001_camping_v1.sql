-- Camping Team Miniapp V1.0 schema
-- This migration assumes the FastAdmin default fa_user table already exists.

ALTER TABLE `fa_user`
  ADD COLUMN `openid` varchar(64) DEFAULT NULL COMMENT '微信小程序openid',
  ADD COLUMN `unionid` varchar(64) DEFAULT NULL COMMENT '微信unionid',
  ADD COLUMN `avatar` varchar(255) DEFAULT NULL COMMENT '头像',
  ADD COLUMN `city` varchar(50) DEFAULT NULL COMMENT '城市',
  ADD COLUMN `gender` tinyint unsigned DEFAULT '0' COMMENT '性别:0未知,1男,2女',
  ADD UNIQUE KEY `uniq_openid` (`openid`);

CREATE TABLE `fa_camp_site` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL COMMENT '营地名称',
  `cover_image` varchar(255) DEFAULT NULL COMMENT '封面图',
  `images` text COMMENT '图片集,逗号分隔或JSON',
  `address` varchar(255) DEFAULT NULL COMMENT '地址',
  `latitude` decimal(10,6) DEFAULT NULL COMMENT '纬度',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '经度',
  `camp_type` varchar(50) DEFAULT NULL COMMENT '营地类型',
  `facilities` varchar(500) DEFAULT NULL COMMENT '配套设施',
  `parking_info` varchar(255) DEFAULT NULL COMMENT '停车信息',
  `price_desc` varchar(255) DEFAULT NULL COMMENT '收费说明',
  `open_time` varchar(100) DEFAULT NULL COMMENT '开放时间',
  `phone` varchar(30) DEFAULT NULL COMMENT '联系电话',
  `score` decimal(3,1) DEFAULT '5.0' COMMENT '评分',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态:0禁用,1启用',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  `deletetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_location` (`latitude`,`longitude`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='露营营地表';

CREATE TABLE `fa_camp_activity` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int unsigned NOT NULL COMMENT '发起人ID',
  `title` varchar(100) NOT NULL COMMENT '活动标题',
  `cover_image` varchar(255) DEFAULT NULL COMMENT '封面图',
  `content` text COMMENT '活动详情',
  `camp_site_id` int unsigned DEFAULT NULL COMMENT '营地ID',
  `address` varchar(255) DEFAULT NULL COMMENT '活动地址',
  `meeting_place` varchar(255) DEFAULT NULL COMMENT '集合地点',
  `latitude` decimal(10,6) DEFAULT NULL COMMENT '纬度',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '经度',
  `start_time` int unsigned NOT NULL COMMENT '开始时间',
  `end_time` int unsigned NOT NULL COMMENT '结束时间',
  `apply_deadline` int unsigned DEFAULT NULL COMMENT '报名截止时间',
  `max_people` int unsigned NOT NULL DEFAULT '1' COMMENT '人数上限,含队长',
  `joined_people` int unsigned NOT NULL DEFAULT '1' COMMENT '已通过人数,含队长',
  `fee` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '费用',
  `difficulty` tinyint unsigned DEFAULT '1' COMMENT '难度等级:1-5',
  `suitable_people` varchar(255) DEFAULT NULL COMMENT '适合人群',
  `equipment` text COMMENT '装备要求',
  `audit_mode` enum('auto','manual') NOT NULL DEFAULT 'manual' COMMENT '报名审核模式',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态:0待审核,1报名中,2已满员,3已结束,4已取消,5拒绝',
  `audit_remark` varchar(255) DEFAULT NULL COMMENT '后台审核备注',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  `deletetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_camp_site_id` (`camp_site_id`),
  KEY `idx_status` (`status`),
  KEY `idx_start_time` (`start_time`),
  KEY `idx_location` (`latitude`,`longitude`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='露营活动表';

CREATE TABLE `fa_activity_apply` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '报名用户ID',
  `people_num` int unsigned NOT NULL DEFAULT '1' COMMENT '报名人数',
  `contact_name` varchar(50) DEFAULT NULL COMMENT '联系人',
  `contact_mobile` varchar(20) DEFAULT NULL COMMENT '联系电话',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态:0待审核,1已通过,2已拒绝,3已取消',
  `audit_user_id` int unsigned DEFAULT NULL COMMENT '审核人ID',
  `audit_remark` varchar(255) DEFAULT NULL COMMENT '审核备注',
  `audit_time` int unsigned DEFAULT NULL COMMENT '审核时间',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动报名表';

CREATE TABLE `fa_activity_member` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '成员用户ID',
  `apply_id` int unsigned DEFAULT NULL COMMENT '来源报名ID',
  `people_num` int unsigned NOT NULL DEFAULT '1' COMMENT '占用人数',
  `role` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '角色:0成员,1队长',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态:1有效,2退出,3移除',
  `join_time` int unsigned DEFAULT NULL COMMENT '加入时间',
  `createtime` int unsigned DEFAULT NULL,
  `updatetime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动成员表';

CREATE TABLE `fa_activity_favorite` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `activity_id` int unsigned NOT NULL COMMENT '活动ID',
  `user_id` int unsigned NOT NULL COMMENT '用户ID',
  `createtime` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_activity_user` (`activity_id`,`user_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='活动收藏表';

-- Transaction rule for apply and approval flows:
-- SELECT * FROM `fa_camp_activity` WHERE `id` = ? FOR UPDATE;
-- Then verify activity status, apply deadline, duplicate apply/member records,
-- and joined_people + people_num <= max_people before writing apply/member rows.
