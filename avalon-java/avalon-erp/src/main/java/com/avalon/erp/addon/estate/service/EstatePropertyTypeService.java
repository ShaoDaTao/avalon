package com.avalon.erp.addon.estate.service;

import com.avalon.core.service.AbstractService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * @author lwlianghehe@gmail.com
 * @date 2025/6/29
 */
@Service
@Slf4j
public class EstatePropertyTypeService extends AbstractService {
    @Override
    public String getServiceName() {
        return "estate.property.type";
    }

    @Override
    public String getLabel() {
        return "房地产类型";
    }
}
