package com.avalon.erp.sys.addon.project.service;

import com.avalon.core.field.Field;
import com.avalon.core.field.Fields;
import com.avalon.core.service.AbstractService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * @author lwlianghehe@gmail.com
 * @date 2025/08/08 17:12
 */
@Service
@Slf4j
public class ProjectStateService extends AbstractService {
    @Override
    public String getServiceName() {
        return "project.state";
    }

    @Override
    public String getLabel() {
        return "项目状态";
    }

    public Field textColor = Fields.createString("文字颜色");
    public Field bgColor = Fields.createString("背景颜色");
    public Field icon = Fields.createImage("图标");
}
