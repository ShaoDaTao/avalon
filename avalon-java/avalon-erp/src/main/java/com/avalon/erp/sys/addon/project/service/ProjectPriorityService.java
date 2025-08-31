package com.avalon.erp.sys.addon.project.service;

import com.avalon.core.field.Field;
import com.avalon.core.field.Fields;
import com.avalon.core.service.AbstractService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * 优先级模型
 * 默认包含 name 字段（继承自 AbstractService.createNameField）
 */
@Service
@Slf4j
public class ProjectPriorityService extends AbstractService {
    @Override
    public String getServiceName() {
        return "project.priority";
    }

    @Override
    public String getLabel() {
        return "优先级";
    }

    // 可扩展属性
    public Field sequence = Fields.createInteger("排序");
    public Field textColor = Fields.createString("文字颜色");
    public Field bgColor = Fields.createString("背景颜色");
    public Field icon = Fields.createImage("图标");
} 